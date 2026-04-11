export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white overflow-hidden">

      {/* 🔥 Glow Background */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] top-[-100px] left-[-100px]" />
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] bottom-[-100px] right-[-100px]" />

      {/* 🔲 Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* 💎 Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        {/* Badge */}
        <div className="mb-6 inline-block px-4 py-1 rounded-full bg-white/10 border border-white/10 text-sm text-gray-300 backdrop-blur">
          🚀 مستقبل الحلول الرقمية
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            نانو سوفت
          </span>
          <br />
          <span className="text-gray-400 text-3xl md:text-5xl font-semibold">
            نصنع حلولك الرقمية
          </span>
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          نقدم خدمات تقنية متكاملة تشمل تطوير الأنظمة، التطبيقات، المواقع
          وخدمات التوصيل الذكية — كل ذلك في منصة واحدة مصممة لتسهيل حياتك.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">

          <button className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
            ابدأ الآن
          </button>

          <button className="px-8 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition">
            تعرف علينا
          </button>

        </div>

      </div>
    </div>
  );
}