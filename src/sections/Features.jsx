// sections/Features.jsx
import { useEffect, useState } from "react";
import { webApi } from "../services/webApi";

export default function Features() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    webApi.getFeatures().then((res) => {
      setFeatures(res.data || res);
    });
  }, []);

  return (
    <div className="py-24 bg-[#111] text-white">
      <h2 className="text-3xl font-bold text-center mb-12">
        مميزاتنا
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {features.map((item) => (
          <div
            key={item.id}
            className="group bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 hover:bg-white/10 transition"
          >
            {/* صورة */}
            {item.image?.medium && (
              <img
                src={item.image.medium}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-lg mb-4"
              />
            )}

            {/* العنوان */}
            <h3 className="text-lg font-semibold mb-2">
              {item.name}
            </h3>

            {/* subtitle */}
            {item.meta_title && (
              <p className="text-xs text-gray-500 mb-2">
                {item.meta_title}
              </p>
            )}

            {/* الوصف */}
            <div
              className="text-sm text-gray-400 line-clamp-4"
              dangerouslySetInnerHTML={{
                __html: item.description,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}