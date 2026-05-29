export default function PageHero({ title, subtitle }) {
  return (
    <div className="relative">
      {/* Hero band with field background */}
      <div
        className="bg-[#1a4e72] py-16 md:py-20 relative overflow-hidden"
        style={{ backgroundImage: "url('/field2.jpg')", backgroundSize: 'cover', backgroundPosition: 'center top' }}
      >
        {/* dark overlay */}
        <div className="absolute inset-0 bg-[#1a4e72]/85" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-white/60 text-sm md:text-base max-w-2xl mx-auto">{subtitle}</p>
          )}
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-6" />
        </div>
      </div>
      {/* Gentle wave fade into page content */}
      <div className="absolute bottom-0 left-0 right-0" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '40px' }}>
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f0f7fb" />
        </svg>
      </div>
    </div>
  );
}
