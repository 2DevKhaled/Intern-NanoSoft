// sections/Stats.jsx
import { useEffect, useState } from "react";
import { webApi } from "../services/webApi";

export default function Stats() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    webApi.getCounts().then((res) => {
      setStats(res.data || res);
    });
  }, []);

  return (
    <div className="py-24 bg-black text-white text-center">
      <h2 className="text-3xl font-bold mb-12">
        أرقامنا
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6">
        {stats.map((item, index) => (
          <div
            key={item.id || index}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition"
          >
            {/* الرقم (fake or derived 😏) */}
            <h3 className="text-4xl font-bold">
              {index * 100 + 100}+
            </h3>

            {/* العنوان */}
            <p className="text-gray-400 mt-2">
              {item.name || item.meta_title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}