import React from 'react';
import { MapPin, Calendar, Star, Users, Package } from 'lucide-react';
import { Crop } from '../../types';

interface CropCardProps {
  crop: Crop;
  onViewDetails?: (crop: Crop) => void;
  onContact?: (farmerId: string) => void;
  onAddToPool?: (cropId: string) => void;
  showActions?: boolean;
}

export default function CropCard({ 
  crop, 
  onViewDetails, 
  onContact, 
  onAddToPool, 
  showActions = true 
}: CropCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'in-pool':
        return 'bg-blue-100 text-blue-800';
      case 'sold':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'Premium':
        return 'bg-purple-100 text-purple-800';
      case 'Grade A':
        return 'bg-green-100 text-green-800';
      case 'Grade B':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={crop.images[0]}
          alt={crop.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <div className="absolute top-3 right-3 flex space-x-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(crop.status)}`}>
            {crop.status}
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getGradeColor(crop.qualityGrade)}`}>
            {crop.qualityGrade}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{crop.name}</h3>
            <p className="text-sm text-gray-600">{crop.variety}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">
              ₹{crop.pricePerUnit}
            </div>
            <div className="text-sm text-gray-500">per {crop.unit}</div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Package className="h-4 w-4 mr-2 text-gray-400" />
            {crop.quantity} {crop.unit} available
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-gray-400" />
            {crop.location.address.split(',').slice(0, 2).join(', ')}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            Harvest: {new Date(crop.harvestDate).toLocaleDateString()}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Star className="h-4 w-4 mr-2 text-gray-400" />
            by {crop.farmerName}
          </div>
        </div>

        {crop.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {crop.description}
          </p>
        )}

        {crop.availableForPooling && (
          <div className="flex items-center text-sm text-blue-600 mb-4">
            <Users className="h-4 w-4 mr-2" />
            Available for pooling
          </div>
        )}

        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={() => onViewDetails?.(crop)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              View Details
            </button>
            
            <button
              onClick={() => onContact?.(crop.farmerId)}
              className="flex-1 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Contact
            </button>

            {crop.availableForPooling && crop.status === 'available' && (
              <button
                onClick={() => onAddToPool?.(crop.id)}
                className="px-3 py-2 border border-blue-300 rounded-md text-sm font-medium text-blue-700 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Users className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}