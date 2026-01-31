import { useState, useEffect } from 'react';
import { predictionAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Loader2, Eye } from 'lucide-react';

export default function History() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, [page]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await predictionAPI.getHistory(page, 20);
      setPredictions(response.data.predictions);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch history');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getLanguageName = (code) => {
    const names = { ha: 'Hausa', yo: 'Yoruba', ig: 'Igbo', pcm: 'Pidgin' };
    return names[code] || code;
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
      <h1 className="text-3xl font-bold mb-8">Prediction History</h1>

      {predictions.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No predictions yet. Start by analyzing some text!</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {predictions.map((pred) => (
              <div key={pred._id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {getLanguageName(pred.language)}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        pred.prediction.label === 0 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {pred.prediction.label_text}
                      </span>
                      <span className="text-sm text-gray-500">
                        {(pred.prediction.confidence * 100).toFixed(1)}% confidence
                      </span>
                    </div>
                    <p className="text-gray-700 line-clamp-2 mb-2">
                      {pred.text}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(pred.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <button className="btn-secondary flex items-center space-x-1">
                    <Eye size={16} />
                    <span>View</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="flex justify-center space-x-2 mt-8">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-gray-700">
                Page {page} of {pagination.pages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === pagination.pages}
                className="btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

