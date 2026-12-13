'use client';

import { use, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import Cropper, { Area } from 'react-easy-crop';
import {
  Download,
  Upload,
  FileText,
  Image as ImageIcon,
  Loader2,
  ChevronDown,
  Lock,
  RotateCcw,
  Eye,
  X,
  CheckCircle,
  Sparkles,
  Printer,
  Palette,
  Wand2,
  Globe,
  Crown,
} from 'lucide-react';
import { templates } from '@/app/data/templates';
import { sampleCandidates } from '@/app/data/sampleCandidates';
import {
  BiodataForm,
  defaultBiodataForm,
  defaultFieldVisibility,
  FieldVisibility,
} from '@/app/types/biodata';
import { PhotoShape } from '@/app/types/template';
import GenericTemplate from '@/app/components/templates/GenericTemplate';
import { generatePDF, generateImage } from '@/app/utils/pdfGenerator';
import { Language, useLanguage } from '@/app/context/LanguageContext';
import getCroppedImg from '@/app/utils/cropImage';
import WhatsAppModal from '@/app/components/ui/WhatsAppModal';
import {
  trackDownload,
  trackFormStep,
  trackPaymentFailed,
  trackPaymentInitiated,
  trackPaymentSuccess,
  trackTemplateSelect,
} from '@/app/utils/analytics';

type PageProps = {
  params: Promise<{ id: string }>;
};

type RazorpaySuccessResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayFailedResponse = {
  error?: {
    description?: string;
  };
};

type RazorpayInstance = {
  open: () => void;
  on: (event: 'payment.failed', cb: (resp: RazorpayFailedResponse) => void) => void;
};

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const DRAFT_STORAGE_KEY = 'biodata_draft_v1';
const UNLOCKS_STORAGE_KEY = 'biodata_unlocks_v1';

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'te', label: 'తెలుగు' },
] as const;

export default function CreatePage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const template = templates.find((t) => t.id === Number(id)) || templates[0];

  const [form, setForm] = useState<BiodataForm>(defaultBiodataForm);
  const [fieldVisibility, setFieldVisibility] = useState<FieldVisibility>(defaultFieldVisibility);
  const [photoShape, setPhotoShape] = useState<PhotoShape | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);

  const [isDownloading, setIsDownloading] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showTemplateDrawer, setShowTemplateDrawer] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [isPaid, setIsPaid] = useState(false);
  const [unlockToken, setUnlockToken] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  const { t, language, setLanguage } = useLanguage();

  // Cropper state
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);

  const steps = [
    { id: 1, label: t.form.basicInfo },
    { id: 2, label: t.form.family },
    { id: 3, label: t.form.contact },
    { id: 4, label: 'Preview & Download' },
  ];

  // Hydrate saved draft from localStorage once
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.form) setForm({ ...defaultBiodataForm, ...parsed.form });
        if (parsed.visibility) setFieldVisibility({ ...defaultFieldVisibility, ...parsed.visibility });
        if (parsed.photoShape) setPhotoShape(parsed.photoShape);
      }
    } catch {
      // Ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  // Persist draft automatically
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ form, visibility: fieldVisibility, photoShape })
      );
    } catch {
      // Ignore quota exceeded (e.g. very large photo)
    }
  }, [form, fieldVisibility, photoShape, hydrated]);

  // Verify free template or persisted signed unlock token when template changes
  useEffect(() => {
    setPaymentError(null);
    if (template.free) {
      setIsPaid(true);
      setUnlockToken(null);
      return;
    }

    let cancelled = false;
    setIsPaid(false);
    setUnlockToken(null);

    try {
      const storedUnlocks = JSON.parse(localStorage.getItem(UNLOCKS_STORAGE_KEY) || '{}');
      const token = storedUnlocks[String(template.id)];
      if (token) {
        fetch('/api/verify-unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, templateId: template.id }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (!cancelled && data.unlocked) {
              setIsPaid(true);
              setUnlockToken(token);
            }
          })
          .catch(() => {
            // Keep locked if verification fails
          });
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      cancelled = true;
    };
  }, [template]);

  const updateForm = (field: keyof BiodataForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleStepChange = (stepId: number) => {
    setActiveStep(stepId);
    const stepObj = steps.find((s) => s.id === stepId);
    if (stepObj) trackFormStep(stepId, stepObj.label);
  };

  const handleFillSample = () => {
    const sample = sampleCandidates[template.id % sampleCandidates.length] || sampleCandidates[0];
    setForm({
      ...sample,
      // Keep user's uploaded photo if they already uploaded one
      photo: form.photo || sample.photo,
    });
  };

  const handleResetForm = () => {
    if (confirm('Clear all entered biodata details?')) {
      setForm(defaultBiodataForm);
      setFieldVisibility(defaultFieldVisibility);
      setPhotoShape(undefined);
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    }
  };

  const addCustomField = (section: 'personal' | 'family' | 'contact') => {
    const newField = {
      id: 'custom_' + Date.now(),
      label: '',
      value: '',
      section,
    };
    setForm((prev) => ({
      ...prev,
      customFields: [...(prev.customFields || []), newField],
    }));
  };

  const updateCustomField = (fieldId: string, key: 'label' | 'value', text: string) => {
    setForm((prev) => ({
      ...prev,
      customFields: (prev.customFields || []).map((f) =>
        f.id === fieldId ? { ...f, [key]: text } : f
      ),
    }));
  };

  const removeCustomField = (fieldId: string) => {
    setForm((prev) => ({
      ...prev,
      customFields: (prev.customFields || []).filter((f) => f.id !== fieldId),
    }));
  };

  const toggleVisibility = (field: keyof BiodataForm) => {
    setFieldVisibility((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result as string);
        setShowCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((_croppedArea: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleCropSave = async () => {
    if (tempImage && croppedAreaPixels) {
      try {
        const croppedImage = await getCroppedImg(tempImage, croppedAreaPixels, rotation);
        if (croppedImage) {
          updateForm('photo', croppedImage);
          setShowCropper(false);
          setTempImage(null);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const saveUnlockToken = (tplId: number, token: string) => {
    try {
      const stored = JSON.parse(localStorage.getItem(UNLOCKS_STORAGE_KEY) || '{}');
      stored[String(tplId)] = token;
      localStorage.setItem(UNLOCKS_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage error
    }
  };

  const logBiodataAnalytics = async (
    tokenOverride?: string | null,
    paymentId?: string,
    orderId?: string
  ) => {
    try {
      await fetch('/api/save-biodata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: template.id,
          templateName: template.name,
          religion: form.religious,
          language,
          unlockToken: tokenOverride ?? unlockToken,
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId,
        }),
      });
    } catch (e) {
      console.error('Failed to log analytics:', e);
    }
  };

  const executeFileDownload = async (
    format: 'pdf' | 'png' | 'jpg' | 'print',
    tokenOverride?: string | null
  ) => {
    try {
      setIsDownloading(true);
      setShowDownloadMenu(false);

      if (format === 'print') {
        window.print();
        trackDownload('print_pdf', template.name, !template.free);
        await logBiodataAnalytics(tokenOverride);
        return;
      }

      const cleanName = form.name ? form.name.trim().replace(/\s+/g, '_') : 'marriage';
      const filename = `${cleanName}_biodata.${format}`;

      if (format === 'pdf') {
        await generatePDF('biodata-template', filename);
      } else {
        await generateImage('biodata-template', format, filename);
      }

      trackDownload(format, template.name, !template.free);
      await logBiodataAnalytics(tokenOverride);
      setShowWhatsAppModal(true);
    } catch (error) {
      alert(`Error generating ${format.toUpperCase()}. Please try again.`);
      console.error(error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePayment = async (targetFormat: 'pdf' | 'png' | 'jpg' | 'print' = 'pdf') => {
    if (!template || template.free) return;

    setPaymentError(null);
    setIsDownloading(true);
    trackPaymentInitiated(template.name, template.price || 49);

    try {
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: template.id }),
      });

      const order = await response.json();
      if (!response.ok || !order?.id) {
        throw new Error(order?.error || 'Could not initiate payment order');
      }

      // Dev-only mock checkout when Razorpay env vars are intentionally absent in local dev
      if (order.mode === 'mock') {
        const mockPaymentId = 'pay_mock_' + Date.now();
        const verifyRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            templateId: template.id,
            razorpay_order_id: order.id,
            razorpay_payment_id: mockPaymentId,
            razorpay_signature: 'mock_sig',
          }),
        });
        const verifyData = await verifyRes.json();
        if (!verifyData.verified || !verifyData.unlockToken) {
          throw new Error(verifyData.error || 'Mock verification failed');
        }
        saveUnlockToken(template.id, verifyData.unlockToken);
        setUnlockToken(verifyData.unlockToken);
        setIsPaid(true);
        trackPaymentSuccess(template.name, template.price || 49, mockPaymentId);
        // Wait one tick so watermark overlay unmounts before capture
        setTimeout(() => {
          executeFileDownload(targetFormat, verifyData.unlockToken);
        }, 80);
        return;
      }

      if (typeof window === 'undefined' || !window.Razorpay) {
        throw new Error('Payment checkout script is still loading. Please try again in a moment.');
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Marriage Biodata Maker',
        description: `Unlock ${template.name}`,
        order_id: order.id,
        handler: async function (rzpResponse: RazorpaySuccessResponse) {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                templateId: template.id,
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.verified && verifyData.unlockToken) {
              saveUnlockToken(template.id, verifyData.unlockToken);
              setUnlockToken(verifyData.unlockToken);
              setIsPaid(true);
              trackPaymentSuccess(
                template.name,
                template.price || 49,
                rzpResponse.razorpay_payment_id
              );
              await logBiodataAnalytics(
                verifyData.unlockToken,
                rzpResponse.razorpay_payment_id,
                order.id
              );
              setTimeout(() => {
                executeFileDownload(targetFormat, verifyData.unlockToken);
              }, 80);
            } else {
              const reason = verifyData.error || 'Signature verification failed';
              setPaymentError(reason);
              trackPaymentFailed(template.name, reason);
            }
          } catch (err: unknown) {
            const reason = err instanceof Error ? err.message : 'Verification network error';
            setPaymentError(reason);
            trackPaymentFailed(template.name, reason);
          } finally {
            setIsDownloading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsDownloading(false);
          },
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.contactNumber,
        },
        theme: {
          color: '#c2410c',
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', (resp: RazorpayFailedResponse) => {
        const msg = resp?.error?.description || 'Payment failed';
        setPaymentError(msg);
        trackPaymentFailed(template.name, msg);
        setIsDownloading(false);
      });
      rzp1.open();
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unable to start checkout. Please try again.';
      setPaymentError(msg);
      trackPaymentFailed(template.name, msg);
      setIsDownloading(false);
    }
  };

  const handleDownload = async (format: 'pdf' | 'png' | 'jpg' | 'print') => {
    if (!template.free && !isPaid) {
      await handlePayment(format);
      return;
    }
    await executeFileDownload(format);
  };

  const renderField = (
    key: keyof BiodataForm,
    label: string,
    placeholder: string,
    suggestions?: string[]
  ) => {
    const listId = suggestions ? `list_${String(key)}` : undefined;
    return (
      <div className="bg-white p-3.5 rounded-xl border border-orange-100 hover:border-orange-300 transition">
        <div className="flex justify-between items-center mb-1.5 gap-2">
          <label className="font-semibold text-gray-800 text-xs sm:text-sm">{label}</label>
          <label className="flex items-center gap-1 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={!!fieldVisibility[key]}
              onChange={() => toggleVisibility(key)}
              className="w-3.5 h-3.5 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
            />
            <span className="text-[11px] text-gray-500">{t.form.includeInBiodata}</span>
          </label>
        </div>
        <input
          type="text"
          list={listId}
          placeholder={placeholder}
          value={(form[key] as string) || ''}
          onChange={(e) => updateForm(key, e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-gray-50/50 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100 transition"
        />
        {suggestions && listId && (
          <datalist id={listId}>
            {suggestions.map((opt) => (
              <option key={opt} value={opt} />
            ))}
          </datalist>
        )}
      </div>
    );
  };

  const renderCustomFields = (section: 'personal' | 'family' | 'contact') => {
    const fields = (form.customFields || []).filter(
      (f) => (!f.section && section === 'personal') || f.section === section
    );
    return (
      <div className="space-y-3 pt-2">
        {fields.map((f) => (
          <div
            key={f.id}
            className="bg-orange-50/60 p-3 rounded-xl border border-orange-200 flex items-center gap-2.5"
          >
            <input
              type="text"
              placeholder="Field Label (e.g. Native Place)"
              value={f.label}
              onChange={(e) => updateCustomField(f.id, 'label', e.target.value)}
              className="w-2/5 border border-gray-300 rounded-lg px-2.5 py-2 text-xs bg-white font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-200"
            />
            <input
              type="text"
              placeholder="Field Value"
              value={f.value}
              onChange={(e) => updateCustomField(f.id, 'value', e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-2.5 py-2 text-xs bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-200"
            />
            <button
              type="button"
              onClick={() => removeCustomField(f.id)}
              className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
              title="Remove Field"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addCustomField(section)}
          className="text-xs font-bold text-orange-700 hover:text-orange-800 flex items-center gap-1 py-1.5 px-3 bg-orange-100 hover:bg-orange-200 rounded-lg transition"
        >
          {t.form.addNewField}
        </button>
      </div>
    );
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <WhatsAppModal
        isOpen={showWhatsAppModal}
        onClose={() => setShowWhatsAppModal(false)}
        biodata={form}
        templateName={template.name}
        onDownloadAgain={(fmt) => executeFileDownload(fmt)}
      />

      <div className="min-h-screen bg-gradient-to-b from-orange-50/60 via-amber-50/30 to-white pb-20">
        {/* Top Editor Toolbar */}
        <div className="bg-white border-b border-orange-100 sticky top-16 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold px-2.5 py-1 bg-orange-100 text-orange-800 rounded-full">
                Step {activeStep}/4
              </span>
              <h1 className="text-sm sm:text-base font-bold text-gray-900 truncate max-w-[220px] sm:max-w-none">
                {template.name}
              </h1>
              <button
                type="button"
                onClick={() => setShowTemplateDrawer(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 px-2.5 py-1 rounded-lg transition"
              >
                <Palette className="w-3.5 h-3.5" />
                Switch Design
              </button>
            </div>

            {/* Stepper */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {steps.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepChange(step.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition ${
                    activeStep === step.id
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {step.id}. {step.label}
                </button>
              ))}
            </div>

            {/* Language + Actions */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1">
                <Globe className="w-3.5 h-3.5 text-gray-500" />
                <select
                  aria-label="Biodata Language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {!template.free && !isPaid ? (
                <button
                  type="button"
                  onClick={() => handlePayment('pdf')}
                  disabled={isDownloading}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-orange-200 transition"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Unlock & Download (₹{template.price})</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                    disabled={isDownloading}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-200 transition"
                  >
                    {isDownloading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {showDownloadMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                      <button
                        type="button"
                        onClick={() => handleDownload('pdf')}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 w-full text-left font-medium"
                      >
                        <FileText className="w-4 h-4 text-red-500" /> Print-Ready PDF (HD)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload('print')}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 w-full text-left font-medium"
                      >
                        <Printer className="w-4 h-4 text-purple-600" /> Vector PDF (Browser Print)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload('png')}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 w-full text-left font-medium"
                      >
                        <ImageIcon className="w-4 h-4 text-blue-500" /> PNG Image (WhatsApp HD)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload('jpg')}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 w-full text-left font-medium"
                      >
                        <ImageIcon className="w-4 h-4 text-amber-500" /> JPG Image
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          {paymentError && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl flex items-center justify-between text-sm">
              <span>{paymentError}</span>
              <button
                type="button"
                onClick={() => setPaymentError(null)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Form Column */}
            <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm space-y-6">
              {/* Quick Actions Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100">
                <p className="text-xs text-gray-500">
                  Auto-saved locally in your browser
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFillSample}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg transition"
                  >
                    <Wand2 className="w-3.5 h-3.5" /> Fill Sample Data
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-red-600 bg-gray-50 hover:bg-red-50 border border-gray-200 px-2.5 py-1.5 rounded-lg transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
              </div>

              {/* Photo Upload + Frame Shape */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50/50 p-4 sm:p-5 rounded-xl border border-orange-100">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm sm:text-base">{t.form.photo}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Upload a clear portrait photo (cropped & framed automatically)
                    </p>
                  </div>
                  <label className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer transition shadow-sm shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{form.photo ? 'Change Photo' : 'Upload Photo'}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                </div>

                {form.photo && (
                  <div className="mt-4 bg-white p-3 rounded-lg border border-orange-200 space-y-3">
                    <div className="flex items-center gap-4">
                      <img
                        src={form.photo}
                        alt="Candidate Preview"
                        className="w-14 h-16 object-cover rounded border border-orange-300"
                      />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" /> Photo Attached
                        </p>
                        <button
                          type="button"
                          onClick={() => updateForm('photo', '')}
                          className="text-xs text-red-600 hover:underline mt-1"
                        >
                          Remove Photo
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100">
                      <span className="text-[11px] font-semibold text-gray-500 mr-1">Frame Shape:</span>
                      {(['rounded', 'arch', 'circle', 'oval'] as PhotoShape[]).map((shape) => {
                        const active = (photoShape || template.config.photoShape || 'rounded') === shape;
                        return (
                          <button
                            key={shape}
                            type="button"
                            onClick={() => setPhotoShape(shape)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize transition ${
                              active
                                ? 'bg-orange-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {shape}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Step 1: Basic Info */}
              {activeStep === 1 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-orange-500" /> {t.form.basicInfo}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {renderField('godName', t.form.godName, 'e.g. || Shree Ganeshay Namah ||', [
                      '|| Shree Ganeshay Namah ||',
                      '|| Om Namo Bhagavate Vasudevaya ||',
                      'Bismillah-ir-Rahman-ir-Rahim',
                      'Ik Onkar Satnam',
                      'Namo Buddhaya',
                    ])}
                    {renderField('biodataTitle', t.form.title, 'e.g. MARRIAGE BIODATA', [
                      'MARRIAGE BIODATA',
                      'BIODATA',
                      'SHUBH VIVAH BIODATA',
                    ])}
                    {renderField('name', t.form.fullName, 'Enter Full Name')}
                    {renderField('dateOfBirth', t.form.dob, 'e.g. 14 February 1996')}
                    {renderField('timeOfBirth', t.form.tob, 'e.g. 08:30 AM')}
                    {renderField('placeOfBirth', t.form.pob, 'Birthplace City & State')}
                    {renderField('height', t.form.height, "e.g. 5 ft 9 in")}
                    {renderField('complexion', t.form.complexion, 'e.g. Fair / Wheatish', [
                      'Very Fair',
                      'Fair',
                      'Wheatish',
                      'Wheatish Fair',
                    ])}
                    {renderField('bloodGroup', t.form.bloodGroup, 'e.g. O+', [
                      'O+',
                      'O-',
                      'A+',
                      'A-',
                      'B+',
                      'B-',
                      'AB+',
                      'AB-',
                    ])}
                    {renderField('religious', t.form.religion, 'e.g. Hindu', [
                      'Hindu',
                      'Jain',
                      'Sikh',
                      'Muslim',
                      'Buddhist',
                      'Christian',
                    ])}
                    {renderField('caste', t.form.caste, 'Enter Caste')}
                    {renderField('subCaste', t.form.subCaste, 'Sub-caste / Community')}
                    {renderField('gotra', t.form.gotra, 'Gotra')}
                    {renderField('rashi', t.form.rashi, 'e.g. Tula (Libra)')}
                    {renderField('nakshatra', t.form.nakshatra, 'e.g. Swati')}
                    {renderField('manglik', t.form.manglik, 'e.g. Non-Manglik', [
                      'Non-Manglik',
                      'No',
                      'Anshik Manglik',
                      'Manglik',
                    ])}
                    {renderField('gan', t.form.gan, 'e.g. Dev Gan', [
                      'Dev Gan',
                      'Manushya Gan',
                      'Rakshas Gan',
                    ])}
                    {renderField('education', t.form.education, 'e.g. MBA (IIM) / B.Tech')}
                    {renderField('occupation', t.form.occupation, 'e.g. Senior Software Engineer')}
                    {renderField('salary', t.form.salary, 'e.g. ₹ 24 LPA (Optional)')}
                    {renderField('languages', t.form.languages, 'e.g. English, Hindi, Marathi')}
                    {renderField('hobbies', t.form.hobbies, 'e.g. Music, Travel, Reading')}
                  </div>
                  {renderCustomFields('personal')}

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleStepChange(2)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition"
                    >
                      Next: Family Details →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Family Details */}
              {activeStep === 2 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-orange-500" /> {t.form.family}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {renderField('fatherName', t.form.fatherName, "Father's Full Name")}
                    {renderField('fatherOccupation', t.form.fatherOcc, "Father's Occupation")}
                    {renderField('motherName', t.form.motherName, "Mother's Full Name")}
                    {renderField('motherOccupation', t.form.motherOcc, "Mother's Occupation")}
                    {renderField('brothers', t.form.brothers, 'e.g. 1 Brother (Married)')}
                    {renderField('sisters', t.form.sisters, 'e.g. 1 Sister (Unmarried)')}
                  </div>
                  {renderCustomFields('family')}

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => handleStepChange(1)}
                      className="px-5 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-semibold text-sm transition"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepChange(3)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition"
                    >
                      Next: Contact Details →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Contact Details */}
              {activeStep === 3 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-orange-500" /> {t.form.contact}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {renderField('contactPerson', t.form.contactPerson, 'Contact Person Name')}
                    {renderField('contactNumber', t.form.contactNo, '+91 98765 43210')}
                    {renderField('email', t.form.email, 'email@example.com')}
                    {renderField('address', t.form.address, 'Full Residence Address')}
                  </div>
                  {renderCustomFields('contact')}

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => handleStepChange(2)}
                      className="px-5 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-semibold text-sm transition"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepChange(4)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md transition"
                    >
                      Preview & Download →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Download */}
              {activeStep === 4 && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-900">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600" /> Ready to Export!
                    </h3>
                    <p className="text-xs text-emerald-700 mt-1">
                      Inspect your full A4 preview on the right. Need a different vibe? Try switching designs anytime without losing your details.
                    </p>
                  </div>

                  {!template.free && !isPaid ? (
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                        <Crown className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-gray-900 text-lg">
                        Unlock {template.name}
                      </h4>
                      <div className="flex items-center justify-center gap-2">
                        {template.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            ₹{template.originalPrice}
                          </span>
                        )}
                        <span className="text-2xl font-black text-orange-600">
                          ₹{template.price}
                        </span>
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          One-Time
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 max-w-sm mx-auto">
                        Instant watermark removal + unlimited high-res PDF, Vector Print, PNG & JPG downloads for 30 days.
                      </p>
                      <button
                        type="button"
                        onClick={() => handlePayment('pdf')}
                        disabled={isDownloading}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
                      >
                        {isDownloading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>Unlock & Download HD PDF (₹{template.price})</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => handleDownload('pdf')}
                        disabled={isDownloading}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <FileText className="w-5 h-5" /> Download Print-Ready PDF (HD)
                      </button>
                      <div className="grid grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleDownload('print')}
                          disabled={isDownloading}
                          className="py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5"
                        >
                          <Printer className="w-4 h-4" /> Vector Print
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload('png')}
                          disabled={isDownloading}
                          className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5"
                        >
                          <ImageIcon className="w-4 h-4" /> PNG (HD)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload('jpg')}
                          disabled={isDownloading}
                          className="py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5"
                        >
                          <ImageIcon className="w-4 h-4" /> JPG
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleStepChange(1)}
                      className="text-xs text-gray-500 hover:text-gray-800 underline font-medium"
                    >
                      ← Edit Basic Details Again
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowTemplateDrawer(true)}
                      className="text-xs text-orange-600 hover:text-orange-700 font-semibold"
                    >
                      Preview in Another Template →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Live A4 Preview Column */}
            <div className="lg:col-span-6 lg:sticky lg:top-36">
              <div className="bg-gray-100/90 p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-inner flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-bold text-gray-600 tracking-wider uppercase flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-orange-500" /> Live A4 Preview
                  </span>
                  <span className="text-[11px] text-gray-500 bg-white px-2.5 py-1 rounded-md border border-gray-200 font-medium">
                    794 × 1123 px (Print A4)
                  </span>
                </div>

                {/* Clear full-document preview (watermark only, no white-out blur blocking details) */}
                <div className="w-full overflow-auto max-h-[800px] flex justify-center bg-gray-200/60 rounded-xl border border-gray-300 p-3 relative">
                  <div
                    style={{
                      width: '516px',
                      minHeight: '730px',
                      position: 'relative',
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        transform: 'scale(0.65)',
                        transformOrigin: 'top left',
                        width: '794px',
                      }}
                    >
                      <GenericTemplate
                        id="biodata-template"
                        data={form}
                        config={template.config}
                        visibility={fieldVisibility}
                        watermark={!template.free && !isPaid}
                        photoShapeOverride={photoShape}
                      />
                    </div>
                  </div>
                </div>

                {/* Subtle bottom CTA strip under preview for unpaid premium templates */}
                {!template.free && !isPaid && (
                  <div className="w-full mt-3 bg-white border border-amber-200 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                    <p className="text-xs text-gray-600">
                      Preview shows watermark. Pay once to export clean HD files.
                    </p>
                    <button
                      type="button"
                      onClick={() => handlePayment('pdf')}
                      disabled={isDownloading}
                      className="shrink-0 inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Unlock ₹{template.price}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* In-Editor Template Switcher Modal */}
        {showTemplateDrawer && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Switch Template Design</h3>
                  <p className="text-xs text-gray-500">
                    Your entered biodata details are preserved automatically
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTemplateDrawer(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {templates.map((item) => {
                  const isCurrent = item.id === template.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        trackTemplateSelect(item.name, item.id, item.free);
                        setShowTemplateDrawer(false);
                        router.push(`/create/${item.id}`);
                      }}
                      className={`text-left rounded-xl border p-3.5 transition flex flex-col justify-between gap-2 ${
                        isCurrent
                          ? 'border-orange-500 bg-orange-50/70 ring-2 ring-orange-200'
                          : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/30'
                      }`}
                    >
                      <div>
                        <div
                          className={`h-16 w-full rounded-lg bg-gradient-to-br ${item.thumbnailColor} mb-2.5 border border-black/10`}
                        />
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                          {item.free ? (
                            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                              FREE
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full shrink-0">
                              ₹{item.price}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.tagline}</p>
                      </div>
                      <span className="text-[11px] font-semibold text-orange-600">
                        {isCurrent ? 'Currently Selected' : 'Preview with my data →'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Photo Cropper Modal */}
        {showCropper && tempImage && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Crop Candidate Photo</h3>
              <div className="relative w-full h-72 rounded-xl overflow-hidden bg-gray-900">
                <Cropper
                  image={tempImage}
                  crop={crop}
                  zoom={zoom}
                  aspect={3 / 4}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-600">Zoom Level:</label>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-48 accent-orange-600"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCropper(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCropSave}
                  className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-lg shadow"
                >
                  Save Photo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
