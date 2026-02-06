import { useState, useRef } from 'react';
import { predictionAPI } from '../services/api';
import toast from 'react-hot-toast';
import LanguageSelector from '../components/LanguageSelector';
import TextInput from '../components/TextInput';
import PredictionResults from '../components/PredictionResults';
import AnalysisProgress from '../components/AnalysisProgress';
import { BarChart3, Loader2 } from 'lucide-react';

export default function Predict() {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('ha');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [analysisStartTime, setAnalysisStartTime] = useState(null);
  const abortControllerRef = useRef(null);

  const handlePredict = async () => {
    if (!text.trim()) {
      toast.error('Please enter some text');
      return;
    }

    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setAnalysisStartTime(Date.now());
    try {
      console.log('Starting prediction for language:', language);
      const response = await predictionAPI.predict(
        { text, language },
        abortControllerRef.current.signal
      );

      console.log('Raw API Response Object:', response);

      // Handle different response structures gracefully
      let resultData = null;
      if (response && response.data && typeof response.data === 'object') {
        resultData = response.data;
      } else if (response && response.prediction) {
        resultData = response;
      } else if (response && response.success && response.data) {
        resultData = response.data;
      }

      console.log('Extracted Result Data:', resultData);

      if (resultData && resultData.prediction) {
        const finalResults = { ...resultData, inputText: text };
        console.log('Setting Results state to:', finalResults);
        setResults(finalResults);
        toast.success('Prediction completed!');
      } else {
        console.error('Invalid response structure - missing prediction field:', response);
        toast.error('Received invalid data from server');
        // Still set results if we have anything to help debug
        if (response) setResults({ _debug: response, inputText: text });
      }
    } catch (error) {
      if (error.name === 'CanceledError' || error.message?.includes('cancel')) {
        toast.error('Analysis stopped by user');
      } else {
        console.error('Prediction error details:', error);
        const errorMessage = typeof error === 'string' ? error : (error.error || error.message || 'Prediction failed');
        toast.error(errorMessage);
        // Show the error in the results area for better debugging
        setResults({ _error: error, inputText: text });
      }
    } finally {
      console.log('Prediction process finished (finally)');
      setLoading(false);
      setAnalysisStartTime(null);
      abortControllerRef.current = null;
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      toast.success('Stopping analysis...');
    }
  };

  const handleClear = () => {
    console.log('Clearing results');
    setText('');
    setResults(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Human-AI Text Attribution
        </h1>
        <p className="mt-2 text-gray-600">
          Analyze text in African languages to determine if it's human-written or AI-generated
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Input</h2>

            <LanguageSelector
              value={language}
              onChange={setLanguage}
            />

            <TextInput
              value={text}
              onChange={setText}
              placeholder={`Enter text in ${getLanguageName(language)}...`}
            />

            <div className="flex space-x-4 mt-4">
              <button
                onClick={handlePredict}
                disabled={loading || !text.trim()}
                className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Analyzing with AI explainability...</span>
                  </>
                ) : (
                  <span>Analyze Text</span>
                )}
              </button>

              <button
                onClick={handleClear}
                className="btn-secondary"
                disabled={loading}
              >
                Clear
              </button>
            </div>

            {text && (
              <div className="mt-4 text-sm text-gray-600">
                <p>Characters: {text.length}</p>
                <p>Words: {text.split(/\s+/).filter(Boolean).length}</p>
              </div>
            )}
          </div>

          {/* Sample Texts */}
          <div className="card">
            <h3 className="font-semibold mb-3">Sample Texts</h3>
            <div className="space-y-2">
              <button
                onClick={() => setText(getSampleText(language))}
                className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm"
              >
                Load sample text
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {loading && analysisStartTime ? (
            <AnalysisProgress
              startTime={analysisStartTime}
              onStop={handleStop}
              textLength={text.length}
            />
          ) : results ? (
            <PredictionResults results={results} />
          ) : (
            <div className="card h-full flex items-center justify-center">
              <div className="text-center text-gray-400">
                <BarChart3 size={64} className="mx-auto mb-4" />
                <p>Results will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getLanguageName(code) {
  const names = {
    ha: 'Hausa',
    yo: 'Yoruba',
    ig: 'Igbo',
    pcm: 'Nigerian Pidgin'
  };
  return names[code] || code;
}

function getSampleText(language) {
  const samples = {
    ha: 'Wannan labari ne game da al\'ummar Hausa da al\'adunsu.',
    yo: 'Itan yii ni nipa awon eniyan Yoruba ati asa won.',
    ig: 'Nke a bu akuko banyere ndi Igbo na omenala ha.',
    pcm: 'Dis na story about Nigerian people and dia culture.'
  };
  return samples[language] || '';
}

