import { useState } from 'react';
import { MapPin, Clock, DollarSign, Heart, Plane, Loader, Sparkles } from 'lucide-react';

interface TravelForm {
  destination: string;
  duration: string;
  budget: string;
  interests: string[];
  travelStyle: string;
  accommodation: string;
}

interface TravelPlan {
  title: string;
  content: string;
}

function App() {
  const [formData, setFormData] = useState<TravelForm>({
    destination: '',
    duration: '',
    budget: '',
    interests: [],
    travelStyle: '',
    accommodation: ''
  });
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
  const [showResult, setShowResult] = useState(false);

  const interests = [
    'Tarih ve Kültür', 'Doğa ve Macera', 'Gastronomi', 'Müze ve Sanat',
    'Plaj ve Dinlence', 'Alışveriş', 'Gece Hayatı', 'Fotoğrafçılık',
    'Spor Aktiviteleri', 'Yerel Deneyimler'
  ];

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateTravelPlan = async () => {
    if (!apiKey) {
      alert('Lütfen Gemini API anahtarınızı girin');
      return;
    }

    if (!formData.destination || !formData.duration || !formData.budget) {
      alert('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    setIsLoading(true);

    try {
      const prompt = `
        Türkçe bir gezi planı oluştur:
        - Hedef: ${formData.destination}
        - Süre: ${formData.duration}
        - Bütçe: ${formData.budget}
        - İlgi Alanları: ${formData.interests.join(', ')}
        - Seyahat Tarzı: ${formData.travelStyle}
        - Konaklama Tercihi: ${formData.accommodation}

        Lütfen detaylı bir gezi planı hazırla. Şunları içersin:
        - Günlük program önerileri
        - Görülmesi gereken yerler
        - Yemek önerileri
        - Tahmini maliyetler
        - Pratik ipuçları
        - Ulaşım bilgileri

        Planı net başlıklar altında ve okumaya uygun şekilde düzenle.
      `;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error('API isteği başarısız');
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Gezi planı oluşturulamadı.';

      setTravelPlan({
        title: `${formData.destination} Gezi Planınız`,
        content: content
      });
      setShowResult(true);
    } catch (error) {
      console.error('Error:', error);
      alert('Gezi planı oluşturulurken bir hata oluştu. Lütfen API anahtarınızı kontrol edin.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setShowResult(false);
    setTravelPlan(null);
    setFormData({
      destination: '',
      duration: '',
      budget: '',
      interests: [],
      travelStyle: '',
      accommodation: ''
    });
  };

  if (showResult && travelPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-3xl font-bold text-gray-800 mb-4">
              <Sparkles className="text-yellow-500" />
              {travelPlan.title}
              <Sparkles className="text-yellow-500" />
            </div>
            <button
              onClick={resetForm}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
            >
              Yeni Plan Oluştur
            </button>
          </div>

          {/* Travel Plan Content */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="prose max-w-none">
              {travelPlan.content.split('\n').map((line, index) => {
                if (line.startsWith('#')) {
                  return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-6 mb-3">{line.replace('#', '').trim()}</h2>;
                } else if (line.startsWith('##')) {
                  return <h3 key={index} className="text-xl font-semibold text-gray-700 mt-4 mb-2">{line.replace('##', '').trim()}</h3>;
                } else if (line.startsWith('-') || line.startsWith('•')) {
                  return <li key={index} className="ml-4 mb-1 text-gray-600">{line.substring(1).trim()}</li>;
                } else if (line.trim()) {
                  return <p key={index} className="mb-3 text-gray-600 leading-relaxed">{line}</p>;
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 text-4xl font-bold text-gray-800 mb-4">
            <Plane className="text-blue-600" size={48} />
            Akıllı Gezi Planlayıcısı
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Gemini AI ile kişiselleştirilmiş gezi planınızı oluşturun. 
            Sadece tercihlerinizi belirtin, gerisini bize bırakın!
          </p>
        </div>

        {/* API Key Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Sparkles className="text-yellow-500" />
            Gemini API Anahtarı
          </h2>
          <div className="space-y-3">
            <input
              type={showApiKey ? "text" : "password"}
              placeholder="Gemini API anahtarınızı girin..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showApi"
                checked={showApiKey}
                onChange={(e) => setShowApiKey(e.target.checked)}
                className="text-blue-600"
              />
              <label htmlFor="showApi" className="text-sm text-gray-600">API anahtarını göster</label>
            </div>
            <p className="text-sm text-gray-500">
              Gemini API anahtarınızı{' '}
              <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                buradan
              </a>{' '}
              alabilirsiniz.
            </p>
          </div>
        </div>

        <form className="space-y-8">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <MapPin className="text-red-500" />
              Temel Bilgiler
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hedef Şehir/Ülke *
                </label>
                <input
                  type="text"
                  placeholder="Örn: Paris, Fransa"
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="inline mr-1" size={16} />
                  Gezi Süresi *
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Süre seçin</option>
                  <option value="1-2 gün">1-2 gün</option>
                  <option value="3-5 gün">3-5 gün</option>
                  <option value="1 hafta">1 hafta</option>
                  <option value="2 hafta">2 hafta</option>
                  <option value="1 ay">1 ay</option>
                  <option value="1 aydan fazla">1 aydan fazla</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="inline mr-1" size={16} />
                  Bütçe Aralığı *
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Bütçe seçin</option>
                  <option value="Düşük bütçe (günde 50-100₺)">Düşük bütçe (günde 50-100₺)</option>
                  <option value="Orta bütçe (günde 100-300₺)">Orta bütçe (günde 100-300₺)</option>
                  <option value="Yüksek bütçe (günde 300-500₺)">Yüksek bütçe (günde 300-500₺)</option>
                  <option value="Lüks bütçe (günde 500₺+)">Lüks bütçe (günde 500₺+)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seyahat Tarzı
                </label>
                <select
                  value={formData.travelStyle}
                  onChange={(e) => setFormData({...formData, travelStyle: e.target.value})}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Tarz seçin</option>
                  <option value="Rahat ve konforlu">Rahat ve konforlu</option>
                  <option value="Macera dolu">Macera dolu</option>
                  <option value="Kültürel keşif">Kültürel keşif</option>
                  <option value="Romantik kaçamak">Romantik kaçamak</option>
                  <option value="Aile gezisi">Aile gezisi</option>
                  <option value="Solo seyahat">Solo seyahat</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Heart className="text-pink-500" />
              İlgi Alanlarınız
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {interests.map((interest) => (
                <label
                  key={interest}
                  className={`flex items-center p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    formData.interests.includes(interest)
                      ? 'bg-blue-100 border-2 border-blue-500 text-blue-800'
                      : 'bg-gray-50 border-2 border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(interest)}
                    onChange={() => handleInterestChange(interest)}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium">{interest}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Accommodation */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Konaklama Tercihi
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Otel', 'Hostel', 'Airbnb', 'Butik otel'].map((type) => (
                <label
                  key={type}
                  className={`flex items-center justify-center p-6 rounded-lg cursor-pointer transition-all duration-300 ${
                    formData.accommodation === type
                      ? 'bg-green-100 border-2 border-green-500 text-green-800'
                      : 'bg-gray-50 border-2 border-gray-200 hover:border-green-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="accommodation"
                    value={type}
                    checked={formData.accommodation === type}
                    onChange={(e) => setFormData({...formData, accommodation: e.target.value})}
                    className="sr-only"
                  />
                  <span className="font-medium">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <div className="text-center">
            <button
              type="button"
              onClick={generateTravelPlan}
              disabled={isLoading}
              className={`inline-flex items-center gap-3 px-12 py-4 text-xl font-semibold text-white rounded-xl transition-all duration-300 ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader className="animate-spin" size={24} />
                  Gezi Planı Hazırlanıyor...
                </>
              ) : (
                <>
                  <Sparkles size={24} />
                  Gezi Planımı Oluştur
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;