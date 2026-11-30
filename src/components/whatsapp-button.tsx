"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";

export function FloatingWhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [isProcessDetailVisible, setIsProcessDetailVisible] = useState(false);

  useEffect(() => {
    const processDetail = document.querySelector(".process-spotlight-card");
    if (!processDetail || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsProcessDetailVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );

    observer.observe(processDetail);
    return () => observer.disconnect();
  }, []);

  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const defaultMessage = encodeURIComponent(siteConfig.whatsappDefaultMessage);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${defaultMessage}`;

  return (
    <aside
      className={`floating-whatsapp-container ${isProcessDetailVisible ? "is-process-detail-visible" : ""}`}
      aria-label="Direct WhatsApp Contact"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onKeyDown={(event) => { if (event.key === "Escape") setIsHovered(false); }}
    >
      {isHovered && (
        <div className="whatsapp-tooltip" role="tooltip">
          <strong>Chat with Patkar Infotech</strong>
          <small>Tell us about your project</small>
        </div>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat with Patkar Infotech on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="0"
          className="whatsapp-icon"
          aria-hidden="true"
        >
          <path
            fill="#FFFFFF"
            d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .16 5.34.16 11.92c0 2.1.55 4.15 1.6 5.96L.1 24l6.27-1.64a11.94 11.94 0 0 0 5.7 1.45h.01c6.57 0 11.91-5.34 11.92-11.91a11.85 11.85 0 0 0-3.48-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88Z"
          />
          <path
            fill="#FFFFFF"
            d="M17.5 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
          />
        </svg>
        <span className="whatsapp-label">WhatsApp</span>
      </a>
    </aside>
  );
}
