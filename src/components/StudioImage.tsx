import { useState } from "react";

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  cropLeftPanel?: boolean;
  loading?: "eager" | "lazy";
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = "",
  containerClassName = "",
  cropLeftPanel = false,
  loading = "lazy",
  fallbackTitle = "Glow & Grace Beauty Studio",
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F0DEDE] text-[#292526] p-6 text-center ${containerClassName}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8B626C]"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M18 9C15.5 14 13 16.5 9 18C13 19.5 15.5 22 18 27C20.5 22 23 19.5 27 18C23 16.5 20.5 14 18 9Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
        <p className="font-serif text-base font-medium text-[#292526]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#5C5456]">Illustrative studio visual</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE7DF] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={
          cropLeftPanel
            ? `block h-full w-[204%] max-w-none object-cover object-[0%_20%] ${className}`
            : `block h-full w-full object-cover ${className}`
        }
      />
    </div>
  );
}
