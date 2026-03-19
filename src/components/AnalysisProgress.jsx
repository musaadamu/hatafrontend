import { useEffect, useState } from 'react';
import { Loader2, CheckCircle, Clock, StopCircle } from 'lucide-react';

/**
 * AnalysisProgress Component
 * Shows real-time progress of the AI analysis with estimated stages
 * NOTE: Progress is ESTIMATED based on typical processing times, not actual backend progress
 */
export default function AnalysisProgress({ startTime, onStop, textLength = 0 }) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  // Estimate total time based on ACTUAL data from previous prediction:
  // Previous prediction: ~1483 seconds (24.7 minutes) for 120 tokens
  // That's approximately 12.36 seconds per token on CPU with LIME
  //
  // Rough token estimation: 1 token ≈ 4-5 characters for Hausa
  // So: estimatedTokens = textLength / 4.5
  // Total time = estimatedTokens * 12 seconds per token

  const estimatedTokens = Math.max(Math.ceil(textLength / 4.5), 10); // Minimum 10 tokens
  const secondsPerToken = 1.2; // Optimized: 100 LIME samples (10x faster)
  const baseTime = 10; // Model loading, tokenization, bias detection
  const estimatedTotalTime = baseTime + (estimatedTokens * secondsPerToken);

  // Analysis stages with realistic durations based on actual performance
  const limeTime = estimatedTokens * secondsPerToken; // Most of the time is LIME

  const stages = [
    { name: 'Initializing model', duration: 3, description: 'Loading AI model and tokenizer' },
    { name: 'Tokenizing text', duration: 2, description: 'Breaking text into tokens for analysis' },
    { name: 'Running AI detection', duration: 5, description: 'Analyzing text with AfroXLMR model' },
    { name: 'Generating explanations', duration: limeTime, description: `Creating LIME explanations for ~${estimatedTokens} tokens (this takes the longest)` },
    { name: 'Detecting bias', duration: 3, description: 'Analyzing for gender, ethnic, and religious bias' },
    { name: 'Finalizing results', duration: 2, description: 'Preparing visualization and highlights' }
  ];

  // Update elapsed time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setElapsedTime(elapsed);

      // Estimate current stage based on elapsed time
      let cumulativeTime = 0;
      for (let i = 0; i < stages.length; i++) {
        cumulativeTime += stages[i].duration;
        if (elapsed < cumulativeTime) {
          setCurrentStage(i);
          break;
        }
      }
      
      // If we've exceeded all stages, stay on the last one
      if (elapsed >= cumulativeTime) {
        setCurrentStage(stages.length - 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  // Calculate total estimated time
  const totalEstimatedTime = stages.reduce((sum, stage) => sum + stage.duration, 0);

  // Progress calculation with cap at 95% to show we're still waiting
  const progressPercentage = Math.min((elapsedTime / totalEstimatedTime) * 100, 95);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="card h-full flex items-center justify-center">
      <div className="w-full max-w-2xl px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <Loader2 className="animate-spin mx-auto mb-4 text-blue-600" size={64} />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Analyzing with AI Explainability
          </h3>
          <p className="text-gray-600 mb-4">
            Processing your text with advanced AI analysis...
          </p>

          {/* Stop Button */}
          {onStop && (
            <button
              onClick={onStop}
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              <StopCircle size={20} />
              Stop Analysis
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Estimated Progress</span>
            <span className="font-mono">{progressPercentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span className="italic">⏱️ Estimated based on text length</span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {formatTime(elapsedTime)} elapsed
            </span>
          </div>
        </div>

        {/* Stages */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="font-semibold text-blue-900 mb-4">Processing Stages:</p>
          <div className="space-y-3">
            {stages.map((stage, index) => {
              const isCompleted = index < currentStage;
              const isCurrent = index === currentStage;
              const isPending = index > currentStage;

              return (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                    isCurrent ? 'bg-blue-100 border border-blue-300' : 'bg-white'
                  }`}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {isCompleted && (
                      <CheckCircle size={20} className="text-green-600" />
                    )}
                    {isCurrent && (
                      <Loader2 size={20} className="text-blue-600 animate-spin" />
                    )}
                    {isPending && (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${
                      isCurrent ? 'text-blue-900' : isCompleted ? 'text-green-800' : 'text-gray-500'
                    }`}>
                      {stage.name}
                    </p>
                    <p className={`text-sm ${
                      isCurrent ? 'text-blue-700' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      {stage.description}
                    </p>
                  </div>
                  {isCurrent && (
                    <div className="text-xs text-blue-600 font-mono">
                      ~{stage.duration}s
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-blue-200 space-y-2">
            <p className="text-sm text-blue-800">
              ⚠️ <strong>Important:</strong> Progress is <em>estimated</em> based on typical processing times for your text length.
              Actual progress may vary depending on system load and text complexity.
            </p>
            <p className="text-xs text-blue-700">
              💡 The system will continue until complete - no timeout! You can stop anytime using the button above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

