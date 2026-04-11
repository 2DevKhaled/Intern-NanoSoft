// sections/Works.jsx
import { useEffect, useState } from "react";
import { webApi } from "../services/webApi";

export default function Works() {
  const [works, setWorks] = useState([]);

  useEffect(() => {
    webApi.getWorks().then((res) => {
      setWorks(res.data || res);
    });
  }, []);

  return (
    <div className="py-24 bg-[#0d0d0d] text-white">
      <h2 className="text-3xl font-bold text-center mb-12">
        فريق العمل
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {works.map((item) => (
          <div
            key={item.id}
            className="group bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition"
          >
            {/* صورة */}
            <div className="flex justify-center mb-4">
              <img
                src={item.image?.medium}
                alt={item.name}
                className="w-28 h-28 rounded-full object-cover border border-white/10 group-hover:scale-105 transition"
              />
            </div>

            {/* الاسم */}
            <h3 className="text-lg font-semibold">
              {item.name}
            </h3>

            {/* الوظيفة */}
            <p className="text-sm text-gray-400">
              {item.meta_description}
            </p>

            {/* الدور */}
            <p className="text-xs text-gray-500 mt-1">
              {item.short_description}
            </p>

            {/* وصف */}
            <div
              className="text-xs text-gray-400 mt-4 line-clamp-3"
              dangerouslySetInnerHTML={{
                __html: item.description,
              }}
            />

            {/* زر */}
            <button className="mt-5 text-sm text-white/80 hover:text-white">
              عرض التفاصيل →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}