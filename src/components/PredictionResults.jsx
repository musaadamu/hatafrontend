import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import TokenVisualizer from './TokenVisualizer';
import BiasChart from './BiasChart';

export default function PredictionResults({ results }) {
  const { prediction, explanation, biasScore, language_name, processing_time } = results;
  const isHuman = prediction.label === 0;

  return (
    <div className="space-y-6">
      {/* Main Prediction */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Prediction</h2>
          <span className="text-sm text-gray-500">{language_name}</span>
        </div>

        <div className="flex items-center space-x-4 mb-4">
          {isHuman ? (
            <CheckCircle size={48} className="text-green-500" />
          ) : (
            <XCircle size={48} className="text-red-500" />
          )}
          <div>
            <p className="text-2xl font-bold">
              {prediction.label_text}
            </p>
            <p className="text-gray-600">
              Confidence: {(prediction.confidence * 100).toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${
              isHuman ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{ width: `${prediction.confidence * 100}%` }}
          />
        </div>

        <div className="mt-4 text-sm text-gray-500">
          Processing time: {processing_time}s
        </div>
      </div>

      {/* Probabilities */}
      <div className="card">
        <h3 className="font-semibold mb-3">Probabilities</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span>Human-written</span>
            <span className="font-mono">{(prediction.probabilities[0] * 100).toFixed(2)}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span>AI-generated</span>
            <span className="font-mono">{(prediction.probabilities[1] * 100).toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* Token Explanation */}
      {explanation && (
        <div className="card">
          <h3 className="font-semibold mb-3">Token Attribution</h3>
          <p className="text-sm text-gray-600 mb-4">
            Highlighted tokens show their importance in the prediction
          </p>
          <TokenVisualizer
            tokens={explanation.tokens}
            importances={explanation.importances}
          />
        </div>
      )}

      {/* Bias Detection */}
      {biasScore && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <h3 className="font-semibold">Bias Detection</h3>
            {biasScore.hasBias && (
              <AlertTriangle size={18} className="text-yellow-500" />
            )}
          </div>
          <BiasChart biasScore={biasScore} />
        </div>
      )}
    </div>
  );
}

