import React, { useState } from 'react';
import { Search, Filter, MapPin, Grid, List } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import CropCard from '../crops/CropCard';
import { Crop } from '../../types';

interface MarketplaceProps {
  onViewChange: (view: string) => void;
}

export default function Marketplace({ onViewChange }: MarketplaceProps) {
  const { crops } = useApp();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);

  const availableCrops = crops.filter(crop => 
    crop.status === 'available' && crop.farmerId !== user?.id
  );

  const categories = ['all', 'vegetables', 'fruits', 'grains', 'spices'];
  const grades = ['all', 'Premium', 'Grade A', 'Grade B', 'Grade C'];

  const filteredCrops = availableCrops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         crop.variety.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         crop.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
                           crop.name.toLowerCase().includes(selectedCategory);
    
    const matchesGrade = selectedGrade === 'all' || crop.qualityGrade === selectedGrade;
    
    const matchesPrice = (!priceRange.min || crop.pricePerUnit >= parseInt(priceRange.min)) &&
                        (!priceRange.max || crop.pricePerUnit <= parseInt(priceRange.max));
    
    return matchesSearch && matchesCategory && matchesGrade && matchesPrice;
  });

  const handleViewDetails = (crop: Crop) => {
    setSelectedCrop(crop);
  };

  const handleContact = (farmerId: string) => {
    // In a real app, this would open the chat/messaging interface
    onViewChange('messages');
  };

  const handleAddToPool = (cropId: string) => {
    onViewChange('pools');
  };

  if (selectedCrop) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSelectedCrop(null)}
            className="text-green-600 hover:text-green-500"
          >
            ← Back to marketplace
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <img
              src={selectedCrop.images[0]}
              alt={selectedCrop.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {selectedCrop.name} - {selectedCrop.variety}
              </h1>
              <p className="text-lg text-gray-600 mt-2">by {selectedCrop.farmerName}</p>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-green-600">
                ₹{selectedCrop.pricePerUnit}
              </span>
              <span className="text-lg text-gray-500">per {selectedCrop.unit}</span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Quantity Available:</span>
                <span className="font-medium">{selectedCrop.quantity} {selectedCrop.unit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Quality Grade:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  selectedCrop.qualityGrade === 'Premium' ? 'bg-purple-100 text-purple-800' :
                  selectedCrop.qualityGrade === 'Grade A' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {selectedCrop.qualityGrade}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Harvest Date:</span>
                <span className="font-medium">{new Date(selectedCrop.harvestDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Location:</span>
                <span className="font-medium">{selectedCrop.location.address}</span>
              </div>
            </div>

            {selectedCrop.description && (
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600">{selectedCrop.description}</p>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={() => handleContact(selectedCrop.farmerId)}
                className="w-full px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Contact Farmer
              </button>
              
              {selectedCrop.availableForPooling && (
                <button
                  onClick={() => handleAddToPool(selectedCrop.id)}
                  className="w-full px-6 py-3 border border-blue-300 rounded-md shadow-sm text-base font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Add to Pool
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
          <p className="mt-1 text-sm text-gray-600">
            Discover fresh produce from farmers across India
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-green-100 text-green-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Grid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-green-100 text-green-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search crops, varieties, farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Grade Filter */}
          <div>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              {grades.map(grade => (
                <option key={grade} value={grade}>
                  {grade === 'all' ? 'All Grades' : grade}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">
          Showing {filteredCrops.length} of {availableCrops.length} crops
        </p>
      </div>

      {/* Crops Grid/List */}
      {filteredCrops.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
        }>
          {filteredCrops.map((crop) => (
            <CropCard
              key={crop.id}
              crop={crop}
              onViewDetails={handleViewDetails}
              onContact={handleContact}
              onAddToPool={handleAddToPool}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <Search className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No crops found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
}