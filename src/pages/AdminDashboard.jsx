import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Loader2, Users, AlertTriangle } from 'lucide-react';

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getDashboard();
      setDashboard(response.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="text-primary-600" size={32} />
            <div>
              <p className="text-gray-600">Total Users</p>
              <p className="text-3xl font-bold">{dashboard?.totalUsers || 0}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="text-orange-600" size={32} />
            <div>
              <p className="text-gray-600">Total Predictions</p>
              <p className="text-3xl font-bold">{dashboard?.totalPredictions || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Users */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold mb-4">Recent Users</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Institution</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dashboard?.recentUsers.map((user) => (
                <tr key={user._id}>
                  <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.role === 'admin' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{user.institution || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Confidence Predictions */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <AlertTriangle className="text-yellow-500" size={20} />
          <span>Low Confidence Predictions</span>
        </h2>
        <div className="space-y-3">
          {dashboard?.lowConfidencePredictions.map((pred) => (
            <div key={pred._id} className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <span className="font-medium">{pred.language.toUpperCase()}</span>
                <span className="text-sm text-gray-600">
                  {(pred.prediction.confidence * 100).toFixed(1)}% confidence
                </span>
              </div>
              <p className="text-sm text-gray-700 line-clamp-2">{pred.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

