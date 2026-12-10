import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { resolveTravelImage, TRAVEL_IMAGES } from '../assets/travelImages';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  fallbackKey?: keyof typeof TRAVEL_IMAGES;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackKey,
  fallbackTitle,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveTravelImage(src, fallbackKey);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#2874F0]/15 via-slate-100 to-[#FFE500]/20 flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-[#2874F0] mb-1.5 opacity-80" />
        <span className="text-xs font-semibold text-slate-700 line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
