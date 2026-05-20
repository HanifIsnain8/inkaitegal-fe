import { ShieldCheck, Users, Trophy, Award } from "lucide-react";

export default function HeroSection() {
    
  const stats = [
    {
      id: 1,
      value: "3",
      label: "Dojo Resmi",
      desc: "Tersebar di wilayah Tegal",
      icon: <ShieldCheck size={24} className="text-red-600" />,
    },
    {
      id: 2,
      value: "300",
      label: "Karateka Aktif",
      desc: "Dari sabuk putih hingga hitam",
      icon: <Users size={24} className="text-red-600" />,
    },
    {
      id: 3,
      value: "50",
      label: "Medali Prestasi",
      desc: "Tingkat regional & nasional",
      icon: <Trophy size={24} className="text-red-600" />,
    },
    {
      id: 4,
      value: "15",
      label: "Sabuk Hitam (DAN)",
      desc: "Pelatih & senior berpengalaman",
      icon: <Award size={24} className="text-red-600" />,
    },
  ];

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat py-24"
      id="home"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1555597673-b21d5c935865')`, 
      }}
    >
      <div className="absolute inset-0 bg-white/65 backdrop-blur-[2px]"></div>

      {/* Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-black text-gray-950 tracking-tight mb-4 mt-12">
          INKAI Kota Tegal
        </h1>

        {/* Description */}
        <p className="text-base md:text-xl text-gray-700 font-medium max-w-2xl leading-relaxed">
          Membangun Karakter, Kedisiplinan, dan Prestasi melalui Seni Bela Diri Karate.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl mt-24">
          {stats.map((stat) => (
            <div 
              key={stat.id}
              className="bg-white/80 backdrop-blur-md border border-white/60 p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between group"
            >
              {/* Bagian Atas: Icon & Angka */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center transition-colors group-hover:bg-red-600 group-hover:text-white duration-300">
                  {stat.icon}
                </div>
                <span className="text-3xl font-black text-gray-950 tracking-tight group-hover:text-red-600 transition-colors">
                  {stat.value}
                </span>
              </div>

              {/* Label & Description */}
              <div>
                <h3 className="text-base font-bold text-gray-950 mb-0.5">
                  {stat.label}
                </h3>
                <p className="text-xs text-gray-500 leading-normal">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}