export default function TextInput({ value, onChange, placeholder }) {
  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;
  const charCount = value.length;
  const maxChars = 50000;  // Match backend limit
  const maxWords = 10000;  // Approximately 50,000 characters

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Enter Text (up to {maxWords.toLocaleString()} words or {maxChars.toLocaleString()} characters)
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={15}
        maxLength={maxChars}
        className="input-field resize-y min-h-[300px]"
      />
      <div className="mt-2 flex justify-between text-sm">
        <div className="text-gray-600">
          <span className="font-medium">Words:</span> {wordCount.toLocaleString()} / {maxWords.toLocaleString()}
          {wordCount > maxWords && (
            <span className="text-orange-600 ml-2">
              ⚠️ Very long text - processing may take several minutes
            </span>
          )}
        </div>
        <div className={`${charCount > maxChars * 0.9 ? 'text-orange-600' : 'text-gray-600'}`}>
          <span className="font-medium">Characters:</span> {charCount.toLocaleString()} / {maxChars.toLocaleString()}
        </div>
      </div>
    </div>
  );
}

