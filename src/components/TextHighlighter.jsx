import { useMemo } from 'react';

/**
 * TextHighlighter Component
 * Displays text with color-coded highlighting based on LIME explanation
 * Green = contributes to Human-written prediction
 * Red/Orange = contributes to AI-generated prediction
 */
export default function TextHighlighter({ text, explanation, prediction }) {
  const highlightedText = useMemo(() => {
    if (!explanation || !explanation.tokens || !explanation.importances) {
      // No explanation available - show plain text
      return <span className="text-gray-800">{text}</span>;
    }

    const { tokens, importances } = explanation;
    const predictedLabel = prediction?.label || 0;

    // Create highlighted spans for each token
    return tokens.map((token, index) => {
      const importance = importances[index] || 0;
      
      // Skip special tokens
      if (token.startsWith('▁') || token === '<s>' || token === '</s>' || token === '<pad>') {
        const cleanToken = token.replace('▁', ' ');
        return <span key={index}>{cleanToken}</span>;
      }

      // Determine color based on prediction and importance
      let backgroundColor = 'transparent';
      let textColor = 'inherit';
      let title = '';

      if (Math.abs(importance) > 0.01) {
        // For Human-written (label 0)
        if (predictedLabel === 0) {
          if (importance > 0) {
            // Positive importance = supports Human-written
            const intensity = Math.min(Math.abs(importance) * 3, 1);
            backgroundColor = `rgba(34, 197, 94, ${intensity * 0.4})`; // Green
            textColor = intensity > 0.5 ? 'white' : 'inherit';
            title = `Supports Human-written (${(importance * 100).toFixed(1)}%)`;
          } else {
            // Negative importance = suggests AI-generated
            const intensity = Math.min(Math.abs(importance) * 3, 1);
            backgroundColor = `rgba(239, 68, 68, ${intensity * 0.3})`; // Red
            title = `Suggests AI-generated (${(Math.abs(importance) * 100).toFixed(1)}%)`;
          }
        } 
        // For AI-generated (label 1)
        else {
          if (importance > 0) {
            // Positive importance = supports AI-generated
            const intensity = Math.min(Math.abs(importance) * 3, 1);
            backgroundColor = `rgba(239, 68, 68, ${intensity * 0.4})`; // Red
            textColor = intensity > 0.5 ? 'white' : 'inherit';
            title = `Supports AI-generated (${(importance * 100).toFixed(1)}%)`;
          } else {
            // Negative importance = suggests Human-written
            const intensity = Math.min(Math.abs(importance) * 3, 1);
            backgroundColor = `rgba(34, 197, 94, ${intensity * 0.3})`; // Green
            title = `Suggests Human-written (${(Math.abs(importance) * 100).toFixed(1)}%)`;
          }
        }
      }

      const cleanToken = token.replace('▁', ' ');

      return (
        <span
          key={index}
          className="inline-block px-0.5 rounded transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor,
            color: textColor,
            cursor: Math.abs(importance) > 0.01 ? 'help' : 'default'
          }}
          title={title}
        >
          {cleanToken}
        </span>
      );
    });
  }, [text, explanation, prediction]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Text Analysis with Highlighting
        </h3>
        {explanation && (
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-gray-600">Human-written indicators</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-gray-600">AI-generated indicators</span>
            </div>
          </div>
        )}
      </div>

      <div className="prose max-w-none">
        <div className="text-base leading-relaxed whitespace-pre-wrap font-mono">
          {highlightedText}
        </div>
      </div>

      {explanation && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            💡 <strong>Tip:</strong> Hover over highlighted words to see their importance scores.
            Darker colors indicate stronger influence on the prediction.
          </p>
        </div>
      )}

      {!explanation && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500 italic">
            ℹ️ Explainability data not available for this prediction.
          </p>
        </div>
      )}
    </div>
  );
}

