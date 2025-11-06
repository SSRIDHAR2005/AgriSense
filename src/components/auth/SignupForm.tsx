import React, { useState } from 'react';
import { Mail, Lock, User, Phone, MapPin, Building, Eye, EyeOff, Loader2, Shield, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export default function SignupForm({ onSwitchToLogin }: SignupFormProps) {
  const [userType, setUserType] = useState<'farmer' | 'buyer'>('farmer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    location: ''
  });
  const [aadhaarData, setAadhaarData] = useState({
    aadhaarNumber: '',
    otp: ''
  });
  const [aadhaarStep, setAadhaarStep] = useState<'input' | 'otp' | 'verified'>('input');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAadhaarLoading, setIsAadhaarLoading] = useState(false);
  
  const { signup, verifyAadhaar } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Only numbers
    setAadhaarData({
      ...aadhaarData,
      [e.target.name]: value
    });
  };

  const handleAadhaarVerification = async () => {
    if (!aadhaarData.aadhaarNumber) {
      setError('Please enter Aadhaar number');
      return;
    }

    if (aadhaarData.aadhaarNumber.length !== 12) {
      setError('Aadhaar number must be 12 digits');
      return;
    }

    setIsAadhaarLoading(true);
    setError('');
    
    try {
      const result = await verifyAadhaar(aadhaarData.aadhaarNumber, aadhaarStep === 'otp' ? aadhaarData.otp : undefined);
      
      if (result.otpSent) {
        setAadhaarStep('otp');
      } else if (result.verified) {
        setAadhaarStep('verified');
        setError(''); // Clear any previous errors
      }
    } catch (err: any) {
      setError(err.message || 'Aadhaar verification failed');
    } finally {
      setIsAadhaarLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation for farmers
    if (userType === 'farmer' && aadhaarStep !== 'verified') {
      setError('Please complete Aadhaar verification first');
      return;
    }

    // Basic validations
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (!formData.phone.match(/^\d{10}$/)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setIsLoading(true);

    try {
      await signup({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        type: userType,
        location: {
          address: formData.location,
          coordinates: [0, 0] // You might want to get actual coordinates
        },
        // Include Aadhaar data for farmers
        ...(userType === 'farmer' && aadhaarStep === 'verified' && {
          aadhaar: {
            aadhaarNumber: aadhaarData.aadhaarNumber,
            isVerified: true
          },
          isAadhaarVerified: true
        })
      });
      
      // Success - form will be handled by parent component
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatAadhaarNumber = (number: string) => {
    return number.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  return (
    <div className="max-w-md w-full space-y-8">
      <div>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Join AgriSense Connect
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Connect with farmers and buyers across India
        </p>
      </div>

      {/* User Type Selection */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-700">I am a:</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setUserType('farmer')}
            className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
              userType === 'farmer'
                ? 'bg-green-50 border-green-200 text-green-700 ring-2 ring-green-500'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            🌾 Farmer
          </button>
          <button
            type="button"
            onClick={() => setUserType('buyer')}
            className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
              userType === 'buyer'
                ? 'bg-blue-50 border-blue-200 text-blue-700 ring-2 ring-blue-500'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            🏢 Buyer
          </button>
        </div>
      </div>

      {/* Aadhaar Verification for Farmers */}
      {userType === 'farmer' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Shield className="h-5 w-5 text-blue-600" />
            <h3 className="text-sm font-medium text-blue-900">Farmer Verification</h3>
            {aadhaarStep === 'verified' && (
              <CheckCircle className="h-4 w-4 text-green-600" />
            )}
          </div>
          
          {aadhaarStep === 'input' && (
            <div className="space-y-3">
              <p className="text-xs text-blue-700">
                Verify your Aadhaar to access government schemes and smart pricing
              </p>
              <div className="relative">
                <input
                  name="aadhaarNumber"
                  type="text"
                  maxLength={14}
                  value={formatAadhaarNumber(aadhaarData.aadhaarNumber)}
                  onChange={handleAadhaarChange}
                  placeholder="Enter 12-digit Aadhaar number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                type="button"
                onClick={handleAadhaarVerification}
                disabled={isAadhaarLoading || aadhaarData.aadhaarNumber.length !== 12}
                className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
              >
                {isAadhaarLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify Aadhaar'}
              </button>
            </div>
          )}

          {aadhaarStep === 'otp' && (
            <div className="space-y-3">
              <p className="text-xs text-blue-700">
                Enter OTP sent to your registered mobile number ending with ••••{aadhaarData.aadhaarNumber.slice(-4)}
              </p>
              <div className="relative">
                <input
                  name="otp"
                  type="text"
                  maxLength={6}
                  value={aadhaarData.otp}
                  onChange={handleAadhaarChange}
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setAadhaarStep('input')}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleAadhaarVerification}
                  disabled={isAadhaarLoading || aadhaarData.otp.length !== 6}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
                >
                  {isAadhaarLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify OTP'}
                </button>
              </div>
            </div>
          )}

          {aadhaarStep === 'verified' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-green-700">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Aadhaar Verified</span>
              </div>
              <span className="text-xs text-gray-600">
                {aadhaarData.aadhaarNumber.slice(0, 4)} •••• {aadhaarData.aadhaarNumber.slice(-4)}
              </span>
            </div>
          )}
        </div>
      )}

      <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder={userType === 'farmer' ? 'Full Name' : 'Business Name'}
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder="Email address"
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder="10-digit phone number"
              pattern="[0-9]{10}"
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="location"
              type="text"
              required
              value={formData.location}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder={userType === 'farmer' ? 'Farm location' : 'Business location'}
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={formData.password}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder="Password (min. 6 characters)"
              minLength={6}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              required
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-10 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
              placeholder="Confirm password"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading || (userType === 'farmer' && aadhaarStep !== 'verified')}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              `Create ${userType === 'farmer' ? 'Farmer' : 'Buyer'} Account`
            )}
          </button>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-green-600 hover:text-green-500 text-sm font-medium"
          >
            Already have an account? Sign in
          </button>
        </div>
      </form>
    </div>
  );
}