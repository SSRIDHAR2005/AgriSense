import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Farmer, Buyer, AadhaarDetails, GovernmentData } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  verifyAadhaar: (aadhaarNumber: string, otp?: string) => Promise<any>;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Mock users data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    email: 'ramesh@farm.com',
    phone: '+91-9876543210',
    type: 'farmer',
    location: {
      address: 'Village Khetpura, Rajasthan, India',
      coordinates: [75.7873, 26.9124]
    },
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rating: 4.8,
    verified: true,
    createdAt: '2024-01-15',
    isAadhaarVerified: true,
    aadhaar: {
      aadhaarNumber: '123456789012',
      isVerified: true,
      kycData: {
        name: 'Ramesh Kumar',
        address: 'Village Khetpura, Rajasthan, India',
        dob: '1985-01-15',
        gender: 'M'
      }
    },
    governmentData: {
      landRecords: {
        surveyNumber: 'SURV123456',
        landSize: 5.2,
        location: 'Village Khetpura, Rajasthan',
        ownershipType: 'Owned'
      },
      soilHealth: {
        soilType: 'Alluvial',
        phLevel: 7.2,
        nutrients: {
          nitrogen: 240,
          phosphorus: 35,
          potassium: 180
        },
        recommendedCrops: ['Tomatoes', 'Onions', 'Wheat', 'Mustard']
      },
      pastCrops: [
        { crop: 'Tomatoes', season: 'Rabi', year: 2023, yield: 12000 },
        { crop: 'Wheat', season: 'Kharif', year: 2023, yield: 8000 }
      ]
    }
  },
  {
    id: '2',
    name: 'Fresh Foods Ltd',
    email: 'buyer@freshfoods.com',
    phone: '+91-9876543211',
    type: 'buyer',
    location: {
      address: 'Mumbai, Maharashtra, India',
      coordinates: [72.8777, 19.0760]
    },
    avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rating: 4.6,
    verified: true,
    createdAt: '2024-01-10',
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('agrisense_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Mock login logic
      const foundUser = mockUsers.find(u => u.email === email);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('agrisense_user', JSON.stringify(foundUser));
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: Partial<User>) => {
    setIsLoading(true);
    try {
      // Mock signup logic
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        type: userData.type || 'farmer',
        location: userData.location || {
          address: '',
          coordinates: [0, 0]
        },
        rating: 0,
        verified: false,
        createdAt: new Date().toISOString(),
        isAadhaarVerified: userData.isAadhaarVerified || false,
        aadhaar: userData.aadhaar,
        governmentData: userData.governmentData
      };
      
      setUser(newUser);
      localStorage.setItem('agrisense_user', JSON.stringify(newUser));
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ FIXED: Properly implemented verifyAadhaar function
  const verifyAadhaar = async (aadhaarNumber: string, otp?: string): Promise<any> => {
    setIsLoading(true);
    try {
      // Mock Aadhaar verification - Replace with actual UIDAI API calls
      if (aadhaarNumber.length !== 12) {
        throw new Error('Invalid Aadhaar number');
      }

      // Simulate OTP verification
      if (!otp) {
        // First step: Send OTP
        console.log(`OTP sent for Aadhaar: ${aadhaarNumber}`);
        return { otpSent: true, message: 'OTP sent to registered mobile' };
      }

      // Second step: Verify OTP and get KYC data
      if (otp === '123456') { // Mock OTP - in real app, verify with UIDAI
        console.log(`Aadhaar verified successfully: ${aadhaarNumber}`);
        
        const kycData = {
          name: user?.name || 'Farmer Name',
          address: user?.location.address || 'Farm Address',
          dob: '1990-01-01',
          gender: 'M'
        };

        // Fetch government data after Aadhaar verification
        const govtData = await fetchGovernmentData(aadhaarNumber);
        
        if (user) {
          const updatedUser = {
            ...user,
            aadhaar: {
              aadhaarNumber,
              isVerified: true,
              kycData
            },
            governmentData: govtData,
            isAadhaarVerified: true
          };
          setUser(updatedUser);
          localStorage.setItem('agrisense_user', JSON.stringify(updatedUser));
        }

        return { 
          verified: true, 
          governmentData: govtData,
          message: 'Aadhaar verified successfully' 
        };
      } else {
        throw new Error('Invalid OTP. Please try 123456');
      }
    } catch (error) {
      console.error('Aadhaar verification failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchGovernmentData = async (aadhaarNumber: string): Promise<GovernmentData> => {
    // Mock government API calls - Replace with actual government portal APIs
    return {
      landRecords: {
        surveyNumber: 'SURV' + aadhaarNumber.slice(-6),
        landSize: 5.2, // acres
        location: 'Village Khetpura, Rajasthan',
        ownershipType: 'Owned'
      },
      soilHealth: {
        soilType: 'Alluvial',
        phLevel: 7.2,
        nutrients: {
          nitrogen: 240,
          phosphorus: 35,
          potassium: 180
        },
        recommendedCrops: ['Tomatoes', 'Onions', 'Wheat', 'Mustard']
      },
      pastCrops: [
        { crop: 'Tomatoes', season: 'Rabi', year: 2023, yield: 12000 },
        { crop: 'Wheat', season: 'Kharif', year: 2023, yield: 8000 }
      ]
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('agrisense_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('agrisense_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      updateProfile,
      verifyAadhaar, // ✅ Now properly exported
      isAuthenticated: !!user,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};