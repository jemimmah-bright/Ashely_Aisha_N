import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { WhatsAppIcon } from './Icons';

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(
    PROFILE.whatsappPrefill
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={`Chat with ${PROFILE.fullName} on WhatsApp at ${PROFILE.phoneDisplay}`}
      title={`Chat on WhatsApp: ${PROFILE.phoneDisplay}`}
    >
      <WhatsAppIcon size={26} />
      <span className="whatsapp-float__label">Chat on WhatsApp</span>
    </a>
  );
}
