import { useRef, useEffect, useState } from "react";

export const StatusBanner = () => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(32);

  useEffect(() => {
    const update = () => {
      if (bannerRef.current) setHeight(bannerRef.current.offsetHeight);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <>
      <div
        ref={bannerRef}
        className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 text-sm font-medium text-[#2c968d] fixed top-0 left-0 right-0 z-50"
      >
        <div className="container mx-auto">
          <p className="text-center text-xs font-medium text-muted-foreground">
            Loi de finances 2026, article 47 (JO du 20/02/2026) • Dernière mise à jour : 28 décembre 2026
          </p>
        </div>
      </div>
      <style>{`:root { --banner-height: ${height}px; }`}</style>
    </>
  );
};
