import React, { useState } from 'react';
import { TrendingUp, TrendingDown, BarChart3, PieChart, Calendar, DollarSign, Package, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export default function Analytics() {
  const { crops, pools, priceData } = useApp();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('30d');

  const userCrops = crops.filter(crop => crop.farmerId === user?.id);
  const userPools = pools.filter(pool => pool.participants.includes(user?.id || ''));
  
  // Calculate analytics data
  const totalRevenue = userCrops.reduce((sum, crop) => sum + (crop.quantity * crop.pricePerUnit), 0);
  const totalSavings = userPools.reduce((sum, pool) => sum + (pool.totalQuantity * 5), 0); // Estimated ₹5 per kg savings
  const avgPoolSavings = userPools.reduce((sum, pool) => sum + pool.estimatedCostSaving, 0) / (userPools.length || 1);

  // Mock historical data
  const revenueHistory = [
    { month: 'Jan', revenue: 15000, savings: 2250 },
    { month: 'Feb', revenue: 18000, savings: 2700 },
    { month: 'Mar', revenue: 22000, savings: 3300 },
    { month: 'Apr', revenue: 25000, savings: 3750 },
    { month: 'May', revenue: 28000, savings: 4200 },
    { month: 'Jun', revenue: 32000, savings: 4800 },
  ];

  const cropDistribution = [
    { name: 'Tomatoes', value: 40, color: '#EF4444' },
    { name: 'Onions', value: 30, color: '#F59E0B' },
    { name: 'Potatoes', value: 20, color: '#8B5CF6' },
    { name: 'Others', value: 10, color: '#10B981' },
  ];

  const marketTrends = priceData.map(price => ({
    crop: price.crop,
    currentPrice: price.currentPrice,
    change: price.change,
    trend: price.trend,
    history: price.history
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user?.type === 'farmer' ? 'Farm Analytics' : 'Market Insights'}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            {user?.type === 'farmer' 
              ? 'Track your farm performance and market trends'
              : 'Analyze market trends and supplier performance'
            }
          </p>
        </div>
        
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 3 months</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-50 text-green-600 border border-green-200">
              <DollarSign className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">
                {user?.type === 'farmer' ? 'Total Revenue' : 'Total Spent'}
              </p>
              <p className="text-2xl font-semibold text-gray-900">₹{totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.5% from last month
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Cost Savings</p>
              <p className="text-2xl font-semibold text-gray-900">₹{totalSavings.toLocaleString()}</p>
              <p className="text-sm text-blue-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                {avgPoolSavings.toFixed(1)}% avg savings
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600 border border-yellow-200">
              <Package className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">
                {user?.type === 'farmer' ? 'Crops Listed' : 'Orders Placed'}
              </p>
              <p className="text-2xl font-semibold text-gray-900">{userCrops.length}</p>
              <p className="text-sm text-yellow-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +3 this month
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-50 text-purple-600 border border-purple-200">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">
                {user?.type === 'farmer' ? 'Pool Participation' : 'Active Suppliers'}
              </p>
              <p className="text-2xl font-semibold text-gray-900">{userPools.length}</p>
              <p className="text-sm text-purple-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +1 this month
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Revenue & Savings Trend</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {revenueHistory.map((data, index) => (
              <div key={data.month} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 text-sm text-gray-600">{data.month}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 bg-gray-200 rounded-full flex-1 max-w-32">
                        <div 
                          className="h-2 bg-green-500 rounded-full"
                          style={{ width: `${(data.revenue / 35000) * 100}%` }}
                        />
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        ₹{data.revenue.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="h-1 bg-gray-200 rounded-full flex-1 max-w-32">
                        <div 
                          className="h-1 bg-blue-500 rounded-full"
                          style={{ width: `${(data.savings / 5000) * 100}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500">
                        ₹{data.savings.toLocaleString()} saved
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Prices */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Market Price Trends</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {marketTrends.map((trend) => (
              <div key={trend.crop} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">{trend.crop}</h4>
                  <p className="text-xs text-gray-500">per kg</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">₹{trend.currentPrice}</div>
                  <div className={`text-xs flex items-center ${
                    trend.trend === 'up' ? 'text-green-600' : 
                    trend.trend === 'down' ? 'text-red-600' : 
                    'text-gray-500'
                  }`}>
                    {trend.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : trend.trend === 'down' ? (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    ) : null}
                    {Math.abs(trend.change)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Crop Distribution & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">
              {user?.type === 'farmer' ? 'Crop Distribution' : 'Purchase Distribution'}
            </h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {cropDistribution.map((crop) => (
              <div key={crop.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: crop.color }}
                  />
                  <span className="text-sm text-gray-700">{crop.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${crop.value}%`,
                        backgroundColor: crop.color 
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{crop.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900">Performance Insights</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <h4 className="font-medium text-green-900">Best Performing Crop</h4>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Tomatoes generated ₹12,500 revenue with 18% profit margin
              </p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <h4 className="font-medium text-blue-900">Pool Efficiency</h4>
              </div>
              <p className="text-sm text-blue-700 mt-1">
                Saved ₹4,200 through pooling with 15% average cost reduction
              </p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-yellow-600" />
                <h4 className="font-medium text-yellow-900">Seasonal Trend</h4>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                Summer crops show 25% higher demand and better pricing
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recommendations</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
            <h4 className="font-medium text-green-900 mb-2">Optimize Crop Mix</h4>
            <p className="text-sm text-green-700">
              Consider increasing tomato production by 20% based on current market demand and your success rate.
            </p>
          </div>

          <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-900 mb-2">Join More Pools</h4>
            <p className="text-sm text-blue-700">
              Participating in 2-3 more pools could save you an additional ₹2,500 in transport costs.
            </p>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
            <h4 className="font-medium text-purple-900 mb-2">Price Timing</h4>
            <p className="text-sm text-purple-700">
              Onion prices are expected to rise 15% next month. Consider holding inventory if possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}