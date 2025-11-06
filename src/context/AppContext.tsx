import React, { createContext, useContext, useState, useEffect } from 'react';
import { Crop, Pool, Message, Notification, Order, PriceData, SmartPriceData, QualityGrade } from '../types';

interface AppContextType {
  crops: Crop[];
  pools: Pool[];
  messages: Message[];
  notifications: Notification[];
  orders: Order[];
  priceData: PriceData[];
  addCrop: (crop: Omit<Crop, 'id' | 'createdAt'>) => void;
  updateCrop: (id: string, updates: Partial<Crop>) => void;
  addToPool: (cropId: string, poolId: string) => void;
  createPool: (pool: Omit<Pool, 'id' | 'createdAt'>) => void;
  sendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  markNotificationRead: (id: string) => void;
  createOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  calculateSmartPrice: (cropData: {
    name: string;
    qualityGrade: QualityGrade;
    location: { address: string; coordinates: [number, number] };
    harvestDate: string;
    farmerId: string;
  }) => Promise<SmartPriceData>;
}

const AppContext = createContext<AppContextType | null>(null);

// Mock data
const mockCrops: Crop[] = [
  {
    id: '1',
    farmerId: '1',
    farmerName: 'Ramesh Kumar',
    name: 'Tomatoes',
    variety: 'Roma',
    quantity: 500,
    unit: 'kg',
    pricePerUnit: 25,
    qualityGrade: 'Grade A',
    harvestDate: '2024-12-20',
    location: {
      address: 'Village Khetpura, Rajasthan',
      coordinates: [75.7873, 26.9124]
    },
    images: ['https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400'],
    description: 'Fresh organic tomatoes, perfect for cooking and processing.',
    availableForPooling: true,
    status: 'available',
    createdAt: '2024-12-15',
  },
  {
    id: '2',
    farmerId: '1',
    farmerName: 'Ramesh Kumar',
    name: 'Onions',
    variety: 'Red Onion',
    quantity: 300,
    unit: 'kg',
    pricePerUnit: 30,
    qualityGrade: 'Premium',
    harvestDate: '2024-12-18',
    location: {
      address: 'Village Khetpura, Rajasthan',
      coordinates: [75.7873, 26.9124]
    },
    images: ['https://images.pexels.com/photos/533342/pexels-photo-533342.jpeg?auto=compress&cs=tinysrgb&w=400'],
    description: 'High-quality red onions with excellent storage life.',
    availableForPooling: true,
    status: 'available',
    createdAt: '2024-12-14',
  }
];

const mockPools: Pool[] = [
  {
    id: '1',
    name: 'Rajasthan Vegetable Pool #1',
    crops: [],
    totalQuantity: 0,
    estimatedCostSaving: 15,
    status: 'forming',
    deliveryDate: '2024-12-25',
    deliveryLocation: {
      address: 'Delhi Wholesale Market',
      coordinates: [77.2090, 28.6139]
    },
    participants: ['1'],
    createdBy: '1',
    createdAt: '2024-12-15',
  }
];

const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'New Pool Member',
    message: 'A farmer has joined your vegetable pool',
    type: 'pool',
    read: false,
    createdAt: '2024-12-15T10:30:00Z',
  },
  {
    id: '2',
    userId: '1',
    title: 'Price Alert',
    message: 'Tomato prices increased by 8% today',
    type: 'price',
    read: false,
    createdAt: '2024-12-15T09:15:00Z',
  }
];

const mockPriceData: PriceData[] = [
  {
    crop: 'Tomatoes',
    currentPrice: 28,
    change: 8.2,
    trend: 'up',
    history: [
      { date: '2024-12-10', price: 22 },
      { date: '2024-12-11', price: 24 },
      { date: '2024-12-12', price: 26 },
      { date: '2024-12-13', price: 25 },
      { date: '2024-12-14', price: 27 },
      { date: '2024-12-15', price: 28 },
    ]
  },
  {
    crop: 'Onions',
    currentPrice: 32,
    change: -2.1,
    trend: 'down',
    history: [
      { date: '2024-12-10', price: 35 },
      { date: '2024-12-11', price: 34 },
      { date: '2024-12-12', price: 33 },
      { date: '2024-12-13', price: 33 },
      { date: '2024-12-14', price: 32 },
      { date: '2024-12-15', price: 32 },
    ]
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [crops, setCrops] = useState<Crop[]>(mockCrops);
  const [pools, setPools] = useState<Pool[]>(mockPools);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [orders, setOrders] = useState<Order[]>([]);
  const [priceData] = useState<PriceData[]>(mockPriceData);

  const addCrop = (cropData: Omit<Crop, 'id' | 'createdAt'>) => {
    const newCrop: Crop = {
      ...cropData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setCrops(prev => [...prev, newCrop]);
  };

  const updateCrop = (id: string, updates: Partial<Crop>) => {
    setCrops(prev => prev.map(crop => 
      crop.id === id ? { ...crop, ...updates } : crop
    ));
  };

  const addToPool = (cropId: string, poolId: string) => {
    const crop = crops.find(c => c.id === cropId);
    if (crop) {
      updateCrop(cropId, { poolId, status: 'in-pool' });
      setPools(prev => prev.map(pool => {
        if (pool.id === poolId) {
          return {
            ...pool,
            crops: [...pool.crops, crop],
            totalQuantity: pool.totalQuantity + crop.quantity
          };
        }
        return pool;
      }));
    }
  };

  const createPool = (poolData: Omit<Pool, 'id' | 'createdAt'>) => {
    const newPool: Pool = {
      ...poolData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setPools(prev => [...prev, newPool]);
  };

  const sendMessage = (messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => [...prev, newOrder]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const calculateSmartPrice = async (cropData: {
    name: string;
    qualityGrade: QualityGrade;
    location: { address: string; coordinates: [number, number] };
    harvestDate: string;
    farmerId: string;
  }): Promise<SmartPriceData> => {
    // Mock government API calls for pricing data
    const msp = await fetchMSP(cropData.name);
    const marketPrice = await fetchMarketPrice(cropData.name);
    const weatherData = await fetchWeatherData(cropData.location.coordinates);
    
    // Calculate base price (MSP or market average)
    const basePrice = Math.max(msp, marketPrice.current);
    
    // Calculate premiums/discounts
    const qualityPremium = calculateQualityPremium(cropData.qualityGrade);
    const locationPremium = calculateLocationPremium(cropData.location.address);
    const seasonalityFactor = calculateSeasonalityFactor(cropData.name, cropData.harvestDate);
    const marketTrend = marketPrice.trend === 'up' ? 1.1 : marketPrice.trend === 'down' ? 0.9 : 1;
    
    // Calculate final recommended price
    const recommendedPrice = basePrice * qualityPremium * locationPremium * seasonalityFactor * marketTrend;
    
    const justification = [
      `MSP: ₹${msp}/kg`,
      `Market trend: ${marketPrice.trend}`,
      `Quality grade: ${cropData.qualityGrade}`,
      `Location: ${locationPremium > 1 ? 'Premium' : 'Standard'}`
    ];

    return {
      basePrice,
      recommendedPrice: Math.round(recommendedPrice * 100) / 100,
      priceRange: {
        min: Math.round(recommendedPrice * 0.9 * 100) / 100,
        max: Math.round(recommendedPrice * 1.1 * 100) / 100
      },
      factors: {
        msp,
        marketTrend: marketTrend,
        qualityPremium,
        locationPremium,
        seasonality: seasonalityFactor
      },
      justification
    };
  };

  // Mock government API functions
  const fetchMSP = async (cropName: string): Promise<number> => {
    const mspData: { [key: string]: number } = {
      'Tomatoes': 18,
      'Onions': 22,
      'Potatoes': 15,
      'Wheat': 20,
      'Rice': 18,
      'Carrots': 16,
      'Cabbage': 12,
      'Cauliflower': 20,
      'Spinach': 25,
      'Lettuce': 30,
      'Peppers': 35,
      'Cucumbers': 18,
      'Corn': 15,
      'Apples': 40,
      'Bananas': 25,
      'Oranges': 30,
      'Mangoes': 45,
      'Grapes': 50
    };
    return mspData[cropName] || 20;
  };

  const fetchMarketPrice = async (cropName: string) => {
    // Mock market data from government sources
    const marketData: { [key: string]: { current: number; trend: 'up' | 'down' | 'stable' } } = {
      'Tomatoes': { current: 25, trend: 'up' },
      'Onions': { current: 30, trend: 'down' },
      'Potatoes': { current: 18, trend: 'stable' }
    };
    return marketData[cropName] || { current: 20, trend: 'stable' };
  };

  const fetchWeatherData = async (coordinates: [number, number]) => {
    // Mock weather data from IMD
    return { temperature: 28, rainfall: 0 };
  };

  const calculateQualityPremium = (grade: QualityGrade): number => {
    const premiums = {
      'Premium': 1.3,
      'Grade A': 1.15,
      'Grade B': 1.0,
      'Grade C': 0.85
    };
    return premiums[grade];
  };

  const calculateLocationPremium = (address: string): number => {
    // Premium for proximity to markets
    return address.includes('Delhi') || address.includes('Mumbai') ? 1.1 : 1.0;
  };

  const calculateSeasonalityFactor = (crop: string, harvestDate: string): number => {
    // Simple seasonality calculation
    const month = new Date(harvestDate).getMonth();
    const seasonalCrops: { [key: string]: number[] } = {
      'Tomatoes': [1.2, 1.2, 1.1, 1.0, 0.9, 0.8, 0.9, 1.0, 1.1, 1.2, 1.2, 1.2],
      'Onions': [1.1, 1.0, 0.9, 0.8, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.2, 1.1],
      'Potatoes': [1.0, 1.0, 1.1, 1.2, 1.3, 1.2, 1.1, 1.0, 1.0, 1.0, 1.0, 1.0]
    };
    return seasonalCrops[crop]?.[month] || 1.0;
  };

  return (
    <AppContext.Provider value={{
      crops,
      pools,
      messages,
      notifications,
      orders,
      priceData,
      addCrop,
      updateCrop,
      addToPool,
      createPool,
      sendMessage,
      markNotificationRead,
      createOrder,
      updateOrderStatus,
      calculateSmartPrice
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};