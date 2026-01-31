import { useState, useEffect } from 'react';
import { statisticsAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Loader2, Users, FileText, MessageSquare, TrendingUp } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Statistics() {
  const [overview, setOverview] = useState(null);
  const [predictionStats, setPredictionStats] = useState([]);
  const [biasStats, setBiasStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const [overviewData, predData, biasData] = await Promise.all([
        statisticsAPI.getOverview(),
        statisticsAPI.getPredictions(),
        statisticsAPI.getBias(),
      ]);
      setOverview(overviewData.data);
      setPredictionStats(predData.data);
      setBiasStats(biasData.data);
    } catch (error) {
      toast.error('Failed to fetch statistics');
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

  const languageChartData = {
    labels: overview?.languageStats.map(s => s._id.toUpperCase()) || [],
    datasets: [
      {
        label: 'Predictions',
        data: overview?.languageStats.map(s => s.count) || [],
        backgroundColor: 'rgba(14, 165, 233, 0.5)',
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">System Statistics</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<FileText size={32} />}
          title="Total Predictions"
          value={overview?.totalPredictions || 0}
          color="bg-blue-500"
        />
        <StatCard
          icon={<Users size={32} />}
          title="Total Users"
          value={overview?.totalUsers || 0}
          color="bg-green-500"
        />
        <StatCard
          icon={<MessageSquare size={32} />}
          title="Feedback Received"
          value={overview?.totalFeedback || 0}
          color="bg-purple-500"
        />
        <StatCard
          icon={<TrendingUp size={32} />}
          title="Languages"
          value={overview?.languageStats.length || 0}
          color="bg-orange-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Predictions by Language</h2>
          <Bar data={languageChartData} />
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Bias Statistics</h2>
          <div className="space-y-4">
            {biasStats.map((stat) => (
              <div key={stat._id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">{stat._id.toUpperCase()}</span>
                  <span className="text-sm text-gray-600">{stat.count} predictions</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Gender: </span>
                    <span className="font-mono">{(stat.avgGenderBias * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Ethnic: </span>
                    <span className="font-mono">{(stat.avgEthnicBias * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Religious: </span>
                    <span className="font-mono">{(stat.avgReligiousBias * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
  return (
    <div className="card">
      <div className="flex items-center space-x-4">
        <div className={`${color} text-white p-3 rounded-lg`}>
          {icon}
        </div>
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold">{value.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

