import { Link } from 'react-router-dom';
import { ArrowRight, Languages, Shield, BarChart3, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Human-AI Text Attribution
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Advanced NLP system for detecting AI-generated text in African languages
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/predict" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2">
                <span>Try It Now</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/statistics" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors">
                View Statistics
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Languages size={32} />}
              title="Multi-Language Support"
              description="Supports Hausa, Yoruba, Igbo, and Nigerian Pidgin"
            />
            <FeatureCard
              icon={<Shield size={32} />}
              title="Bias Detection"
              description="Identifies gender, ethnic, and religious biases"
            />
            <FeatureCard
              icon={<BarChart3 size={32} />}
              title="Explainability"
              description="LIME-based token-level attribution"
            />
            <FeatureCard
              icon={<Zap size={32} />}
              title="High Accuracy"
              description="99%+ accuracy with AfroXLMR model"
            />
          </div>
        </div>
      </div>

      {/* Languages */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Supported Languages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <LanguageCard name="Hausa" code="ha" speakers="70M+" />
            <LanguageCard name="Yoruba" code="yo" speakers="45M+" />
            <LanguageCard name="Igbo" code="ig" speakers="30M+" />
            <LanguageCard name="Nigerian Pidgin" code="pcm" speakers="100M+" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card text-center hover:shadow-lg transition-shadow">
      <div className="text-primary-600 mb-4 flex justify-center">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

function LanguageCard({ name, code, speakers }) {
  return (
    <div className="card text-center">
      <div className="text-4xl mb-2">🇳🇬</div>
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-sm text-gray-600">{speakers} speakers</p>
      <p className="text-xs text-gray-400 mt-1">Code: {code}</p>
    </div>
  );
}

