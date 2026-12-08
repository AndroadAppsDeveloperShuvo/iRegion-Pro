import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  MoreVertical, 
  X, 
  ExternalLink,
  CheckCircle2,
  User,
  MessageCircle,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { APPLE_ID_WA_1, APPLE_ID_WA_2, buildModIpaWaLink, ServiceTab } from './ServicesShowcase';

export const Navbar: React.FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(true);
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceTab>('apple-id');
  const [imgError, setImgError] = useState(false);
  const autoCloseTimerRef = useRef<number | null>(null);

  const cancelAutoClose = () => {
    if (autoCloseTimerRef.current !== null) {
      window.clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    }
  };

  useEffect(() => {
    autoCloseTimerRef.current = window.setTimeout(() => {
      setIsProfileOpen(false);
      autoCloseTimerRef.current = null;
    }, 3000);

    return () => cancelAutoClose();
  }, []);

  const handleOpenProfile = () => {
    cancelAutoClose();
    setIsProfileOpen(true);
  };

  const handleCloseProfile = () => {
    cancelAutoClose();
    setIsProfileOpen(false);
  };

  const photoUrl = "https://i.ibb.co/hxSvj93k/1361-A89-D-C62-E-40-EB-B206-C0-EE3964-E92-B.jpg";
  const bioUrl = "https://androadappsdevelopershuvo.github.io/biodata.com/";
  const modWaLink = buildModIpaWaLink();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 shadow-2xs">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          {/* Left Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0066FF] flex items-center justify-center text-white shadow-sm shadow-blue-500/20">
              <Smartphone className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                iRegion Pro
              </span>
              <span className="text-[11px] text-slate-500 block leading-tight">
                অ্যাপল আইডি এড্রেস জেনারেটর
              </span>
            </div>
          </div>

          {/* Right: Three Dots / Developer Profile Button */}
          <button
            onClick={handleOpenProfile}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer text-slate-700"
            title="ডেভেলপার প্রোফাইল"
            aria-label="Developer Profile"
          >
            <div className="w-6 h-6 rounded-full overflow-hidden border border-blue-500/40 shrink-0 bg-blue-50 flex items-center justify-center">
              {!imgError ? (
                <img
                  src={photoUrl}
                  alt="Developer Shuvo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <User className="w-3.5 h-3.5 text-blue-600" />
              )}
            </div>
            <MoreVertical className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </header>

      {/* Developer Profile Modal */}
      {isProfileOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
          onClick={handleCloseProfile}
        >
          <div 
            className="relative w-full max-w-[340px] sm:max-w-sm bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 text-center space-y-2.5 max-h-[96vh] overflow-y-auto"
            onClick={(e) => {
              e.stopPropagation();
              cancelAutoClose();
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseProfile}
              className="absolute top-3 right-3 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Profile Avatar */}
            <div className="relative mx-auto w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-[#0066FF] to-blue-400 shadow-sm">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={photoUrl}
                    alt="Developer Shuvo"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <User className="w-7 h-7 text-slate-400" />
                )}
              </div>
            </div>

            {/* Name with Blue Verified Tick */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Shuvo · iOS Solutions
                </h3>
                {/* Official Blue Tick */}
                <div className="relative flex items-center justify-center text-[#0066FF]" title="Verified Service Provider">
                  <CheckCircle2 className="w-4.5 h-4.5 fill-[#0066FF] text-white" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                ভেরিফায়েড Apple ID ও iPhone প্রিমিয়াম সার্ভিস
              </p>
            </div>

            {/* Dual Service Switcher Tabs */}
            <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  cancelAutoClose();
                  setActiveServiceTab('apple-id');
                }}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeServiceTab === 'apple-id'
                    ? 'bg-white text-emerald-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Apple ID সার্ভিস</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelAutoClose();
                  setActiveServiceTab('mod-ipa');
                }}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeServiceTab === 'mod-ipa'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Mod / IPA অ্যাপ</span>
              </button>
            </div>

            {/* Active Service Content */}
            {activeServiceTab === 'apple-id' ? (
              <div className="rounded-xl bg-gradient-to-b from-[#F0FDF4] to-[#ECFDF5] border border-emerald-300/80 p-3 text-left space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>ফ্রেশ অফিসিয়াল Apple ID</span>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white shadow-2xs tracking-wide">
                    পেইড সার্ভিস
                  </span>
                </div>

                <p className="text-[11px] text-slate-700 leading-snug font-sans">
                  নিজের <strong>নম্বর ও জিমেইল</strong> দিয়ে ১০০% সিকিউর অফিসিয়াল ভেরিফাইড Apple ID বানিয়ে নিন।
                </p>

                <div className="grid grid-cols-2 gap-1 bg-white/85 rounded-lg p-2 border border-emerald-200/90 text-[10px] text-slate-700">
                  <div className="flex items-center gap-1 font-medium text-emerald-950">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>নিজস্ব নম্বর ও জিমেইল</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-emerald-950">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>১০-১৫ মিনিটে ডেলিভারি</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-emerald-950">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>বিকাশ / নগদ পেমেন্ট</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-emerald-950">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>নির্ভরযোগ্য সাপোর্ট</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 font-medium text-center">
                  অর্ডার করতে সরাসরি WhatsApp-এ মেসেজ দিন:
                </div>

                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                  <a
                    href={APPLE_ID_WA_1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[11px] transition-colors shadow-2xs cursor-pointer active:scale-[0.98]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                    <span>01778526313</span>
                  </a>

                  <a
                    href={APPLE_ID_WA_2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[11px] transition-colors shadow-2xs cursor-pointer active:scale-[0.98]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                    <span>01921526301</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-gradient-to-b from-indigo-50 to-blue-50/70 border border-indigo-200 p-3 text-left space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-indigo-950 font-bold text-xs">
                    <Zap className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>iPhone Mod / IPA অ্যাপ</span>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white shadow-2xs tracking-wide">
                    পেইড সার্ভিস
                  </span>
                </div>

                <p className="text-[11px] text-slate-700 leading-snug font-sans">
                  জেলব্রেক বা অ্যাকাউন্ট রিস্ক ছাড়াই যেকোনো <strong>Mod / Pro অ্যাপ ও গেম</strong> ইনস্টল করে নিন কম খরচে।
                </p>

                <div className="grid grid-cols-2 gap-1 bg-white/85 rounded-lg p-2 border border-indigo-200/80 text-[10px] text-slate-700">
                  <div className="flex items-center gap-1 font-medium text-indigo-950">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>প্রিমিয়াম ভার্সন অ্যাপ</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-indigo-950">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>গেমসে বাড়তি সুবিধা</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-indigo-950">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>১০০% সেফ (No Jailbreak)</span>
                  </div>
                  <div className="flex items-center gap-1 font-medium text-indigo-950">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <span>আপডেট ও সাপোর্ট</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 font-medium text-center">
                  পছন্দের অ্যাপের নাম লিখে WhatsApp-এ মেসেজ দিন:
                </div>

                <a
                  href={modWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-[11px] transition-colors shadow-2xs cursor-pointer active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                  <span>WhatsApp Only: +8801921526301</span>
                </a>
              </div>
            )}

            {/* Other Services & Website Link */}
            <div className="pt-0.5">
              <a
                href={bioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0066FF] hover:bg-blue-600 text-white font-semibold text-xs transition-colors shadow-xs cursor-pointer active:scale-[0.98]"
              >
                <span>অন্যান্য সার্ভিস ও ওয়েবসাইট ভিজিট করুন</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
