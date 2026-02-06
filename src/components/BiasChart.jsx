export default function BiasChart({ biasScore }) {
  const biases = [
    { name: 'Gender Bias', value: biasScore.genderBias, color: 'bg-pink-500' },
    { name: 'Ethnic Bias', value: biasScore.ethnicBias, color: 'bg-purple-500' },
    { name: 'Religious Bias', value: biasScore.religiousBias, color: 'bg-blue-500' },
    { name: 'Overall Bias', value: biasScore.overallBias, color: 'bg-red-500' },
  ];

  const getBiasLevel = (value) => {
    if (value < 0.2) return { text: 'Low', color: 'text-green-600' };
    if (value < 0.5) return { text: 'Moderate', color: 'text-yellow-600' };
    if (value < 0.7) return { text: 'High', color: 'text-orange-600' };
    return { text: 'Very High', color: 'text-red-600' };
  };

  return (
    <div className="space-y-4">
      {biases.map((bias) => {
        const level = getBiasLevel(bias.value);
        return (
          <div key={bias.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">{bias.name}</span>
              <span className={`text-sm font-semibold ${level.color}`}>
                {(bias.value * 100).toFixed(1)}% - {level.text}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${bias.color} transition-all`}
                style={{ width: `${bias.value * 100}%` }}
              />
            </div>
          </div>
        );
      })}

      {biasScore.biasLevel && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm">
            <span className="font-semibold">Bias Level:</span>{' '}
            <span className={getBiasLevel(biasScore.overallBias).color}>
              {typeof biasScore.biasLevel === 'string'
                ? biasScore.biasLevel.replace('_', ' ').toUpperCase()
                : String(biasScore.biasLevel || '').toUpperCase()}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

