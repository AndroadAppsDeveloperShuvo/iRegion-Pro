import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Check,
  Zap,
  X,
  ZoomIn,
  Smartphone,
  ArrowRight
} from 'lucide-react';

export type ServiceTab = 'apple-id' | 'mod-ipa';

const APPLE_ID_WA_MSG = encodeURIComponent(
  "𝐻𝐼々ᗪᴇᴠʟᴏᴘᴇʀ—͟͞Sʜᴜᴠᴏ...𝐼 𝐜𝐚𝐦𝐞 𝐟𝐫𝐨𝐦 𝐘𝐨𝐮𝐫 𝘄𝗲𝗯𝘀𝗶𝘁𝗲...𝐼 𝓝ℯ𝓮𝓭࿐ꫝ  ꫝ𝙥𝗉𝗹𝗲  𝑰𝐷✓"
);

export const APPLE_ID_WA_1 = `https://wa.me/8801778526313?text=${APPLE_ID_WA_MSG}`;
export const APPLE_ID_WA_2 = `https://wa.me/8801921526301?text=${APPLE_ID_WA_MSG}`;

export function buildModIpaWaLink(appName?: string): string {
  const cleanApp = appName?.trim();
  const text = cleanApp
    ? `𝐻𝐼々ᗪᴇᴠʟᴏᴘᴇʀ—͟͞Sʜᴜᴠᴏ...𝐼 𝐜𝐚𝐦𝐞 𝐟𝐫𝐨𝐦 𝐘𝐨𝐮𝐫 𝘄𝗲𝗯𝘀𝗶𝘁𝗲...আমার iPhone-এ "${cleanApp}" (Mod / Pro IPA) অ্যাপটি ইনস্টল করতে চাই।`
    : `𝐻𝐼々ᗪᴇᴠʟᴏᴘᴇʀ—͟͞Sʜᴜᴠᴏ...𝐼 𝐜𝐚𝐦𝐞 𝐟𝐫𝐨𝐦 𝐘𝐨𝐮𝐫 𝘄𝗲𝗯𝘀𝗶𝘁𝗲...আমি আমার iPhone-এ Mod / Pro অ্যাপ ও গেম ইনস্টল করতে চাই।`;
  return `https://wa.me/8801921526301?text=${encodeURIComponent(text)}`;
}

const POSTER_APPLE_ID = '/assets/aistudio/IMG_0748_ea6c3cce.jpeg';
const POSTER_MOD_IPA = '/assets/aistudio/IMG_0746_8c49feb8.jpeg';

interface ServicesQuickBarProps {
  onSelectService: (service: ServiceTab) => void;
}

export const ServicesQuickBar: React.FC<ServicesQuickBarProps> = ({ onSelectService }) => {
  return (
    <div className="grid grid-cols-2 gap-2 mb-4">
      <button
        type="button"
        onClick={() => onSelectService('apple-id')}
        className="group text-left p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 hover:border-emerald-400 shadow-2xs transition-all cursor-pointer active:scale-[0.98]"
      >
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
            <ShieldCheck className="w-3 h-3" />
            Apple ID
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
        </div>
        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
          ফ্রেশ অফিসিয়াল Apple ID
        </p>
        <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 leading-snug">
          নিজস্ব নম্বর ও জিমেইলে · ১০-১৫ মিনিটে ডেলিভারি
        </p>
      </button>

      <button
        type="button"
        onClick={() => onSelectService('mod-ipa')}
        className="group text-left p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 hover:border-indigo-400 shadow-2xs transition-all cursor-pointer active:scale-[0.98]"
      >
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
            <Sparkles className="w-3 h-3" />
            Mod / IPA
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-indigo-600 group-hover:translate-x-0.5 transition-transform" />
        </div>
        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
          iPhone Mod / Pro অ্যাপ
        </p>
        <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 leading-snug">
          জেলব্রেক ছাড়াই ১০০% সেফ প্রিমিয়াম অ্যাপ ও গেম
        </p>
      </button>
    </div>
  );
};

interface ServicesSectionProps {
  activeModalService: ServiceTab | null;
  onOpenModal: (service: ServiceTab | null) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  activeModalService,
  onOpenModal
}) => {
  const [selectedTab, setSelectedTab] = useState<ServiceTab>('apple-id');
  const [desiredApp, setDesiredApp] = useState<string>('');
  const [zoomedPoster, setZoomedPoster] = useState<{ src: string; alt: string } | null>(null);

  const renderAppleIdCard = (isModal: boolean = false) => (
    <div className={`bg-white rounded-2xl border border-emerald-200/90 overflow-hidden ${isModal ? '' : 'shadow-xs'}`}>
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <div>
            <h3 className="text-sm sm:text-base font-bold leading-tight">
              নতুন iPhone নিয়েছেন বা ফ্রেশ Apple ID লাগবে?
            </h3>
            <p className="text-[11px] text-emerald-100">
              প্রিমিয়াম ভেরিফাইড অফিসিয়াল Apple ID সার্ভিস
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs whitespace-nowrap">
          পেইড সার্ভিস
        </span>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          {/* Poster Preview */}
          <div
            onClick={() => setZoomedPoster({ src: POSTER_APPLE_ID, alt: 'প্রিমিয়াম Apple ID সার্ভিস পোস্টার' })}
            className="relative w-full sm:w-40 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-950 cursor-pointer group mx-auto max-w-[210px] sm:max-w-none"
            title="বড় করে দেখতে ক্লিক করুন"
          >
            <img
              src={POSTER_APPLE_ID}
              alt="প্রিমিয়াম Apple ID সার্ভিস"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform"
            />
            <div className="absolute bottom-2 right-2 bg-black/65 text-white text-[10px] px-2 py-1 rounded-md flex items-center gap-1 backdrop-blur-xs">
              <ZoomIn className="w-3 h-3" />
              <span>বড় করে দেখুন</span>
            </div>
          </div>

          {/* Details & CTA */}
          <div className="flex-1 space-y-3">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              অন্যের শেয়ার করা বা রিস্কি ID না নিয়ে <strong>নিজের নম্বর ও জিমেইল</strong> দিয়ে বানিয়ে নিন একদম সিকিউর ও অফিসিয়াল Apple ID।
            </p>

            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-emerald-900 mb-1">⚡ যা যা থাকছে:</p>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>নিজস্ব নম্বর ও জিমেইলে ভেরিফাইড ID</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>দ্রুত ডেলিভারি (১০–১৫ মিনিটের মধ্যে)</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>বিকাশ ও নগদ পেমেন্টের সুবিধা</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>ফুল সেটআপ ও নির্ভরযোগ্য সাপোর্ট</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-semibold text-slate-600">
                👉 দেরি না করে এখনই WhatsApp-এ মেসেজ করুন:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={APPLE_ID_WA_1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs transition-colors shadow-xs active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>WhatsApp: 01778526313</span>
                </a>
                <a
                  href={APPLE_ID_WA_2}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs transition-colors shadow-xs active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>WhatsApp: 01921526301</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModIpaCard = (isModal: boolean = false) => (
    <div className={`bg-white rounded-2xl border border-indigo-200/90 overflow-hidden ${isModal ? '' : 'shadow-xs'}`}>
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 shrink-0" />
          <div>
            <h3 className="text-sm sm:text-base font-bold leading-tight">
              iPhone Mod / Pro অ্যাপ ও গেম সার্ভিস
            </h3>
            <p className="text-[11px] text-indigo-100">
              iPhone ইউজারদের জন্য দারুণ সুখবর! (IPA Installation)
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs whitespace-nowrap">
          পেইড সার্ভিস
        </span>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          {/* Poster Preview */}
          <div
            onClick={() => setZoomedPoster({ src: POSTER_MOD_IPA, alt: 'Mod / IPA App Installation Service পোস্টার' })}
            className="relative w-full sm:w-40 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-950 cursor-pointer group mx-auto max-w-[210px] sm:max-w-none"
            title="বড় করে দেখতে ক্লিক করুন"
          >
            <img
              src={POSTER_MOD_IPA}
              alt="iPhone Mod / IPA App Installation Service"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform"
            />
            <div className="absolute bottom-2 right-2 bg-black/65 text-white text-[10px] px-2 py-1 rounded-md flex items-center gap-1 backdrop-blur-xs">
              <ZoomIn className="w-3 h-3" />
              <span>বড় করে দেখুন</span>
            </div>
          </div>

          {/* Details & CTA */}
          <div className="flex-1 space-y-3">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              প্রিয় এডিটিং অ্যাপের ওয়াটারমার্ক, লক করা ফিচার কিংবা পেইড সাবস্ক্রিপশন নিয়ে আর টেনশন নয়! আপনার iPhone-এ যেকোনো ধরনের <strong>Mod / Pro অ্যাপ এবং গেম</strong> ইনস্টল করে নিন খুব কম খরচে ও দ্রুত সময়ে।
            </p>

            <div className="bg-indigo-50/70 border border-indigo-200/80 rounded-xl p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-indigo-900 mb-1">🎯 আমাদের সার্ভিসে যা যা থাকছে:</p>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>যেকোনো পেইড অ্যাপের প্রিমিয়াম ভার্সন ইনস্টলেশন</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>গেমসে বাড়তি সুবিধা ও স্মুথ পারফরম্যান্স</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>কোনো অ্যাকাউন্ট রিস্ক বা জেলব্রেক ছাড়াই ১০০% সেফ প্রসেস</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>অ্যাপ আপডেট ও ব্যবহারের সহজ গাইডলাইন</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>তাৎক্ষণিক রেসপন্স ও নির্ভরযোগ্য সাপোর্ট</span>
              </div>
            </div>

            {/* Optional app name input + WhatsApp Only Message button */}
            <div className="space-y-2 pt-1">
              <label className="block text-[11px] font-semibold text-slate-600">
                💡 পছন্দের অ্যাপ/গেমের নাম লিখে WhatsApp-এ মেসেজ দিন:
              </label>
              <input
                type="text"
                value={desiredApp}
                onChange={(e) => setDesiredApp(e.target.value)}
                placeholder="যেমন: CapCut Pro, Lightroom, Shadowrocket..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 text-slate-800 placeholder:text-slate-400"
              />
              <a
                href={buildModIpaWaLink(desiredApp)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                <span>WhatsApp (Only Message): +8801921526301</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Inline Services Showcase Section at Bottom of Main Container */}
      <section className="mt-8 pt-6 border-t border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                আমাদের প্রিমিয়াম সার্ভিসসমূহ
              </h2>
              <p className="text-[11px] text-slate-500">
                ভেরিফাইড Apple ID ও iPhone Mod/IPA অ্যাপ ইনস্টলেশন
              </p>
            </div>
          </div>

          {/* Service Tabs */}
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setSelectedTab('apple-id')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedTab === 'apple-id'
                  ? 'bg-white text-emerald-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🍎 Apple ID সার্ভিস
            </button>
            <button
              type="button"
              onClick={() => setSelectedTab('mod-ipa')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedTab === 'mod-ipa'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚡ Mod / IPA অ্যাপ
            </button>
          </div>
        </div>

        {selectedTab === 'apple-id' ? renderAppleIdCard(false) : renderModIpaCard(false)}
      </section>

      {/* Quick Service Modal when clicked from Top Quick Bar */}
      {activeModalService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => onOpenModal(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onOpenModal(null)}
              className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-black/25 hover:bg-black/40 text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {activeModalService === 'apple-id'
              ? renderAppleIdCard(true)
              : renderModIpaCard(true)}
          </div>
        </div>
      )}

      {/* Fullscreen Poster Lightbox */}
      {zoomedPoster && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setZoomedPoster(null)}
        >
          <button
            type="button"
            onClick={() => setZoomedPoster(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            aria-label="Close poster preview"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomedPoster.src}
            alt={zoomedPoster.alt}
            className="max-h-[90vh] max-w-full rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
