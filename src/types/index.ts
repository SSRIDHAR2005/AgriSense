export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'farmer' | 'buyer';
  location: {
    address: string;
    coordinates: [number, number];
  };
  avatar?: string;
  rating: number;
  verified: boolean;
  createdAt: string;
  // New Aadhaar fields
  aadhaar?: AadhaarDetails;
  governmentData?: GovernmentData;
  isAadhaarVerified?: boolean;
}

export interface AadhaarDetails {
  aadhaarNumber: string;
  isVerified: boolean;
  kycData?: {
    name: string;
    address: string;
    dob: string;
    gender: string;
  };
}

export interface GovernmentData {
  landRecords?: {
    surveyNumber: string;
    landSize: number;
    location: string;
    ownershipType: string;
  };
  soilHealth?: {
    soilType: string;
    phLevel: number;
    nutrients: {
      nitrogen: number;
      phosphorus: number;
      potassium: number;
    };
    recommendedCrops: string[];
  };
  pastCrops?: Array<{
    crop: string;
    season: string;
    year: number;
    yield: number;
  }>;
}

export interface SmartPriceData {
  basePrice: number;
  recommendedPrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  factors: {
    msp: number;
    marketTrend: number;
    qualityPremium: number;
    locationPremium: number;
    seasonality: number;
  };
  justification: string[];
}

export type QualityGrade = 'Premium' | 'Grade A' | 'Grade B' | 'Grade C';

export interface Farmer extends User {
  type: 'farmer';
  farmDetails: {
    farmName: string;
    farmSize: number;
    farmingType: string;
    certifications: string[];
  };
}

export interface Buyer extends User {
  type: 'buyer';
  businessDetails: {
    businessName: string;
    businessType: string;
    dealingCapacity: string;
  };
}

export interface Crop {
  id: string;
  farmerId: string;
  farmerName: string;
  name: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  qualityGrade: QualityGrade;
  harvestDate: string;
  location: {
    address: string;
    coordinates: [number, number];
  };
  images: string[];
  description: string;
  availableForPooling: boolean;
  poolId?: string;
  status: 'available' | 'in-pool' | 'sold' | 'delivered';
  createdAt: string;
}

export interface Pool {
  id: string;
  name: string;
  crops: Crop[];
  totalQuantity: number;
  estimatedCostSaving: number;
  status: 'forming' | 'ready' | 'in-transit' | 'delivered';
  deliveryDate: string;
  deliveryLocation: {
    address: string;
    coordinates: [number, number];
  };
  participants: string[];
  createdBy: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'farmer' | 'buyer';
  receiverId: string;
  content: string;
  type: 'text' | 'image' | 'file';
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'pool' | 'order' | 'message' | 'price' | 'delivery';
  read: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  cropId: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in-transit' | 'delivered' | 'cancelled';
  deliveryDate: string;
  deliveryAddress: string;
  createdAt: string;
}

export interface PriceData {
  crop: string;
  currentPrice: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  history: Array<{
    date: string;
    price: number;
  }>;
}