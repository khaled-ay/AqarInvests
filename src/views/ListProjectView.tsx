import React, { useState, useEffect } from 'react';
import { ProjectCategory, ProjectSubmission } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { 
  Building2, 
  PlusCircle, 
  CheckCircle2, 
  ArrowLeft, 
  Image as ImageIcon, 
  User, 
  DollarSign, 
  MapPin, 
  TrendingUp, 
  FileText,
  X,
  Upload,
  Calculator
} from 'lucide-react';

interface ListProjectViewProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const ListProjectView: React.FC<ListProjectViewProps> = ({
  onSuccess,
  onCancel
}) => {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
  ]);

  // Financial fields for auto ROI computation
  const [estAnnualIncome, setEstAnnualIncome] = useState<number>(42500);

  const [formData, setFormData] = useState<ProjectSubmission>({
    titleEn: '',
    titleAr: '',
    shortDescriptionEn: '',
    shortDescriptionAr: '',
    fullDescriptionEn: '',
    fullDescriptionAr: '',
    category: 'residential',
    price: 500000,
    minInvestment: 50000,
    expectedRoi: '8.5% Net',
    city: 'Dubai',
    country: 'UAE',
    addressEn: '',
    addressAr: '',
    images: [],
    totalArea: '',
    unitsAvailable: 10,
    completionDate: 'Q4 2026',
    developerName: '',
    guaranteedYield: '',
    paymentPlanEn: '',
    paymentPlanAr: '',
    contactType: 'owner',
    contactName: '',
    companyName: '',
    phone: '',
    whatsapp: '',
    email: ''
  });

  // Automatically calculate ROI % when price or estAnnualIncome changes
  useEffect(() => {
    if (formData.price > 0 && estAnnualIncome > 0) {
      const calculatedPct = ((estAnnualIncome / formData.price) * 100).toFixed(1);
      setFormData(prev => ({
        ...prev,
        expectedRoi: `${calculatedPct}% Net ROI`
      }));
    }
  }, [formData.price, estAnnualIncome]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    e.target.value = '';
  };

  const handleAddImage = () => {
    if (imageUrlInput.trim() !== '') {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.titleEn || !formData.price || !formData.contactName || (!formData.phone && !formData.whatsapp)) {
      setErrorMsg(lang === 'en' ? 'Please fill in all required fields (Title, Price, Contact Name, and Phone/WhatsApp).' : 'يرجى ملء كافة الحقول المطلوبة (عنوان المشروع، السعر، اسم للتواصل، ورقم الهاتف أو الواتساب).');
      return;
    }

    setSubmitting(true);

    try {
      const payload: ProjectSubmission = {
        ...formData,
        images: images.length > 0 ? images : [
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
        ]
      };

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Failed to submit project');
      }

      setSubmittedSuccess(true);
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMsg(lang === 'en' ? 'An error occurred while submitting your project. Please try again.' : 'حدث خطأ أثناء إرسال المشروع. يرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-950 text-emerald-400 border-2 border-emerald-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="text-3xl font-extrabold text-white">
          {t('submissionSuccessTitle')}
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
          {t('submissionSuccessMsg')}
        </p>

        <div className="pt-4">
          <button
            onClick={onSuccess}
            className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm rounded-xl shadow-lg transition-colors"
          >
            {t('backToProjects')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-900 px-4 py-2 rounded-xl border border-slate-800"
        >
          <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <span>{t('backToProjects')}</span>
        </button>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white">
          {t('submitFormTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          {t('submitFormSubtitle')}
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-950/80 border border-rose-500/50 rounded-xl text-rose-200 text-xs font-bold">
          {errorMsg}
        </div>
      )}

      {/* Main Submission Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Basic Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-3">
            <Building2 className="w-5 h-5" />
            <span>{t('step1')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('titleEnLabel')} *
              </label>
              <input
                type="text"
                required
                value={formData.titleEn}
                onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                placeholder="e.g. Marina Crown Luxury Serviced Apartments"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('titleArLabel')}
              </label>
              <input
                type="text"
                value={formData.titleAr}
                onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                placeholder="مثال: شقق مارينا كراون الفندقية الفاخرة"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('categoryLabel')} *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ProjectCategory })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="residential">{t('residential')}</option>
                <option value="commercial">{t('commercial')}</option>
                <option value="land">{t('land')}</option>
                <option value="hospitality">{t('hospitality')}</option>
                <option value="industrial">{t('industrial')}</option>
                <option value="mixed_use">{t('mixed_use')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('priceUsdLabel')} *
              </label>
              <input
                type="number"
                required
                min={10000}
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('estAnnualIncome')}
              </label>
              <input
                type="number"
                min={0}
                value={estAnnualIncome}
                onChange={(e) => setEstAnnualIncome(Number(e.target.value))}
                placeholder="e.g. 42500"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('minInvestmentUsdLabel')}
              </label>
              <input
                type="number"
                min={1000}
                value={formData.minInvestment}
                onChange={(e) => setFormData({ ...formData, minInvestment: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('expectedRoiLabel')} ({t('autoCalculatedRoi')})
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.expectedRoi}
                  onChange={(e) => setFormData({ ...formData, expectedRoi: e.target.value })}
                  placeholder="e.g. 8.5% Net ROI"
                  className="w-full px-4 py-3 bg-slate-950 border border-emerald-500/50 text-emerald-400 font-bold rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
                <Calculator className="w-4 h-4 text-emerald-400 absolute right-3 top-3.5" />
              </div>
            </div>

          </div>

          {/* ROI Live Preview Box */}
          {formData.price > 0 && estAnnualIncome > 0 && (
            <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-300">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold">
                  {lang === 'ar' ? 'العائد الاستثماري المحسوب تلقائياً:' : 'Auto-Calculated Yield:'}
                </span>
              </div>
              <span className="font-extrabold text-sm text-emerald-400 bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-500/40 font-mono">
                {((estAnnualIncome / formData.price) * 100).toFixed(1)}% / {lang === 'ar' ? 'سنوياً' : 'yr'}
              </span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('shortDescEnLabel')}
            </label>
            <input
              type="text"
              value={formData.shortDescriptionEn}
              onChange={(e) => setFormData({ ...formData, shortDescriptionEn: e.target.value })}
              placeholder="Brief summary of the investment opportunity..."
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              {t('fullDescEnLabel')}
            </label>
            <textarea
              rows={4}
              value={formData.fullDescriptionEn}
              onChange={(e) => setFormData({ ...formData, fullDescriptionEn: e.target.value })}
              placeholder="Comprehensive description of the project, features, amenities, and investment potential..."
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 resize-none"
            ></textarea>
          </div>
        </div>

        {/* Section 2: Location & Specs */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-3">
            <MapPin className="w-5 h-5" />
            <span>{t('step2')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('cityLabel')} *
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Dubai, Riyadh, Cairo"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('countryLabel')} *
              </label>
              <input
                type="text"
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="e.g. UAE, Saudi Arabia, Egypt"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('totalAreaLabel')}
              </label>
              <input
                type="text"
                value={formData.totalArea}
                onChange={(e) => setFormData({ ...formData, totalArea: e.target.value })}
                placeholder="e.g. 15,000 sqm or 1,200 sq ft avg"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('developerNameLabel')}
              </label>
              <input
                type="text"
                value={formData.developerName}
                onChange={(e) => setFormData({ ...formData, developerName: e.target.value })}
                placeholder="e.g. Emaar Signature Properties"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('completionDateLabel')}
              </label>
              <input
                type="text"
                value={formData.completionDate}
                onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                placeholder="e.g. Ready for Occupancy / Q4 2026"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('guaranteedYield')}
              </label>
              <input
                type="text"
                value={formData.guaranteedYield}
                onChange={(e) => setFormData({ ...formData, guaranteedYield: e.target.value })}
                placeholder="e.g. 8% Net Annual Rental Guarantee"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

          </div>
        </div>

        {/* Section 3: Gallery Images */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-3">
            <ImageIcon className="w-5 h-5" />
            <span>{t('step3')}</span>
          </div>

          <p className="text-xs text-slate-400">
            {t('maxImagesNotice')}
          </p>

          {/* Local Gallery Device Upload Box */}
          <label className="relative flex flex-col items-center justify-center p-6 border-2 border-dashed border-emerald-500/40 hover:border-emerald-400 bg-slate-950/60 rounded-2xl cursor-pointer group transition-colors text-center">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Upload className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-white mb-1">
              {t('uploadFromDevice')}
            </span>
            <span className="text-[11px] text-slate-400">
              {t('dragOrClickImages')} (PNG, JPG, WEBP)
            </span>
          </label>

          {/* Fallback URL Input */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 block">
              {t('addUrlOption')}:
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700"
              >
                Add URL
              </button>
            </div>
          </div>

          {/* Image Previews */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300">
              {lang === 'ar' ? `الصور المضافة (${images.length}):` : `Uploaded Photos (${images.length}):`}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative h-28 rounded-xl overflow-hidden border border-slate-800 group bg-slate-950 shadow-md">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1.5 right-1.5 p-1.5 bg-slate-950/80 hover:bg-rose-600 text-white rounded-full transition-colors"
                    title="Remove image"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 bg-emerald-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: Contact Person */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-3">
            <User className="w-5 h-5" />
            <span>{t('step4')}</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              {t('contactTypeLabel')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, contactType: 'owner' })}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-colors ${
                  formData.contactType === 'owner'
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-slate-950 text-slate-400 border-slate-800'
                }`}
              >
                {t('ownerOption')}
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, contactType: 'broker' })}
                className={`py-3 px-4 rounded-xl text-xs font-bold border transition-colors ${
                  formData.contactType === 'broker'
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-slate-950 text-slate-400 border-slate-800'
                }`}
              >
                {t('brokerOption')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('contactNameLabel')} *
              </label>
              <input
                type="text"
                required
                value={formData.contactName}
                onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                placeholder="Full Name"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('companyNameLabel')}
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="e.g. Gulf Apex Real Estate"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('phoneLabel')} *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value, whatsapp: formData.whatsapp || e.target.value })}
                placeholder="+971501234567"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('whatsappLabel')} *
              </label>
              <input
                type="tel"
                required
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                placeholder="+971501234567"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 mb-1">
                {t('emailLabel')}
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@company.com"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{submitting ? t('submittingBtn') : t('submitBtn')}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
