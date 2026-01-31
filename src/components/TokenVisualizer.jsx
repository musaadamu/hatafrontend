export default function TokenVisualizer({ tokens, importances }) {
  const getColor = (importance) => {
    // Map importance (0-1) to color intensity
    const intensity = Math.floor(importance * 255);
    return `rgba(255, ${255 - intensity}, ${255 - intensity}, 0.7)`;
  };

  return (
    <div className="flex flex-wrap gap-2">
      {tokens.map((token, idx) => {
        const importance = importances[idx] || 0;
        const backgroundColor = getColor(importance);
        
        return (
          <span
            key={idx}
            className="px-2 py-1 rounded text-sm font-mono transition-all hover:scale-110"
            style={{ backgroundColor }}
            title={`Importance: ${(importance * 100).toFixed(1)}%`}
          >
            {token}
          </span>
        );
      })}
    </div>
  );
}

