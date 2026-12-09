import { useState } from 'react';

// სურათი სათადარიგო ვარიანტით: თუ src ცარიელია ან ვერ ჩაიტვირთა - ვაჩვენებთ fallback-ს
export function ImageWithFallback({ src, alt, className = '', fallback, ...props }) {
  // ვიმახსოვრებთ, რომელ src-ზე იყო შეცდომა: ახალ src-ს ისევ ვცდით
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) return fallback;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy" // ბრაუზერი ტვირთავს, როცა სურათი ეკრანთან ახლოსაა
      className={className}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}
