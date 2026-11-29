import React from 'react';
import type { ProjectItem } from '../data/content';

interface Props {
  id: ProjectItem['id'];
  tag: string;
}

export const WorkMockup: React.FC<Props> = ({ id, tag }) => {
  return (
    <div className="mockup-frame" aria-hidden="true">
      <div className="mockup-bar">
        <span className="mockup-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mockup-tag" dir="ltr">
          {tag}
        </span>
      </div>

      {id === 'daria' && (
        <svg className="mockup-svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="24" y1="50" x2="396" y2="50" stroke="rgba(255,255,255,0.1)" />
          <text x="24" y="38" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="1.2">
            SPEED INDEX
          </text>
          <text x="396" y="38" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
            27× FASTER
          </text>
          <rect x="24" y="70" width="156" height="7" rx="3.5" fill="rgba(255,255,255,0.2)" />
          <rect x="24" y="88" width="372" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
          <rect x="24" y="88" width="352" height="7" rx="3.5" fill="#FFFFFF" />
          <circle cx="322" cy="156" r="42" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <circle cx="322" cy="156" r="26" stroke="rgba(255,255,255,0.16)" strokeDasharray="3 4" />
          <line x1="322" y1="114" x2="322" y2="198" stroke="rgba(255,255,255,0.18)" />
          <line x1="280" y1="156" x2="364" y2="156" stroke="rgba(255,255,255,0.18)" />
          <line x1="292" y1="126" x2="352" y2="186" stroke="rgba(255,255,255,0.12)" />
          <line x1="352" y1="126" x2="292" y2="186" stroke="rgba(255,255,255,0.12)" />
          <circle cx="322" cy="156" r="4.5" fill="#FFFFFF" />
          <rect x="24" y="128" width="196" height="60" rx="6" stroke="rgba(255,255,255,0.14)" />
          <text x="38" y="152" fill="#FFFFFF" fontFamily="Geist, Inter, sans-serif" fontSize="19" fontWeight="500">
            57
          </text>
          <text x="38" y="169" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            RELEASES
          </text>
          <line x1="122" y1="140" x2="122" y2="178" stroke="rgba(255,255,255,0.12)" />
          <text x="138" y="152" fill="#FFFFFF" fontFamily="Geist, Inter, sans-serif" fontSize="19" fontWeight="500">
            27
          </text>
          <text x="138" y="169" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            AUTO TESTS
          </text>
        </svg>
      )}

      {id === 'uhis' && (
        <svg className="mockup-svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="44" height="22" rx="11" fill="#FFFFFF" />
          <text x="46" y="38" textAnchor="middle" fill="#000000" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="600">
            FA
          </text>
          <rect x="76" y="24" width="44" height="22" rx="11" stroke="rgba(255,255,255,0.25)" />
          <text x="98" y="38" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9.5">
            EN
          </text>
          <rect x="128" y="24" width="44" height="22" rx="11" stroke="rgba(255,255,255,0.25)" />
          <text x="150" y="38" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9.5">
            AR
          </text>
          <rect x="180" y="24" width="44" height="22" rx="11" stroke="rgba(255,255,255,0.25)" />
          <text x="202" y="38" textAnchor="middle" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9.5">
            TR
          </text>
          <path
            d="M24 126 C64 126, 74 74, 114 74 C154 74, 164 156, 204 156 C244 156, 254 92, 294 92 C334 92, 354 130, 396 118"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path
            d="M24 126 C70 126, 86 100, 126 100 C166 100, 176 140, 216 140 C256 140, 274 108, 314 108 C354 108, 366 126, 396 124"
            stroke="rgba(255,255,255,0.24)"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <circle cx="114" cy="74" r="3.5" fill="#FFFFFF" />
          <circle cx="204" cy="156" r="3.5" fill="#FFFFFF" />
          <circle cx="294" cy="92" r="3.5" fill="#FFFFFF" />
          <line x1="24" y1="184" x2="396" y2="184" stroke="rgba(255,255,255,0.12)" />
          <text x="24" y="203" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            01 CLINIC
          </text>
          <text x="164" y="203" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            02 AUDIO TEST
          </text>
          <text x="396" y="203" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="9">
            03 BOOKING →
          </text>
        </svg>
      )}

      {id === 'dibadin' && (
        <svg className="mockup-svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="22" width="104" height="174" rx="6" stroke="rgba(255,255,255,0.14)" />
          <rect x="36" y="38" width="60" height="6" rx="3" fill="rgba(255,255,255,0.7)" />
          <rect x="36" y="56" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
          <rect x="36" y="70" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
          <rect x="36" y="84" width="74" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
          <line x1="36" y1="108" x2="116" y2="108" stroke="rgba(255,255,255,0.1)" />
          <rect x="36" y="122" width="80" height="22" rx="4" fill="rgba(255,255,255,0.08)" />
          <rect x="36" y="152" width="80" height="22" rx="4" fill="#FFFFFF" />
          <text x="76" y="166" textAnchor="middle" fill="#000000" fontFamily="Inter, sans-serif" fontSize="8.5" fontWeight="600">
            FILTER
          </text>
          <rect x="144" y="22" width="118" height="80" rx="6" stroke="rgba(255,255,255,0.18)" />
          <rect x="278" y="22" width="118" height="80" rx="6" stroke="rgba(255,255,255,0.18)" />
          <rect x="144" y="116" width="118" height="80" rx="6" stroke="rgba(255,255,255,0.18)" />
          <rect x="278" y="116" width="118" height="80" rx="6" stroke="rgba(255,255,255,0.18)" />
          <text x="158" y="46" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            SW-48P-PRO
          </text>
          <text x="158" y="62" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="8.5">
            IN STOCK · 142
          </text>
          <rect x="158" y="76" width="52" height="11" rx="2" fill="rgba(255,255,255,0.14)" />
          <text x="292" y="46" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            RT-10G-CORE
          </text>
          <text x="292" y="62" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="8.5">
            IN STOCK · 64
          </text>
          <rect x="292" y="76" width="52" height="11" rx="2" fill="rgba(255,255,255,0.14)" />
          <text x="158" y="140" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            SFP28-LR
          </text>
          <text x="158" y="156" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="8.5">
            IN STOCK · 310
          </text>
          <rect x="158" y="170" width="52" height="11" rx="2" fill="rgba(255,255,255,0.14)" />
          <text x="292" y="140" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            RACK-42U
          </text>
          <text x="292" y="156" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="8.5">
            IN STOCK · 28
          </text>
          <rect x="292" y="170" width="52" height="11" rx="2" fill="rgba(255,255,255,0.14)" />
        </svg>
      )}

      {id === 'xenterra' && (
        <svg className="mockup-svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="24" y1="48" x2="396" y2="48" stroke="rgba(255,255,255,0.18)" />
          <line x1="24" y1="88" x2="396" y2="88" stroke="rgba(255,255,255,0.1)" />
          <line x1="24" y1="128" x2="396" y2="128" stroke="rgba(255,255,255,0.1)" />
          <line x1="24" y1="168" x2="396" y2="168" stroke="rgba(255,255,255,0.1)" />
          <text x="24" y="36" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            MODEL
          </text>
          <text x="150" y="36" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            OUTPUT
          </text>
          <text x="252" y="36" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            TIER A
          </text>
          <text x="396" y="36" textAnchor="end" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="9">
            EXPORT FOB
          </text>
          <text x="24" y="73" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10.5">
            XT-550M BIFACIAL
          </text>
          <text x="150" y="73" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            550 Wp
          </text>
          <text x="252" y="73" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            21.8%
          </text>
          <text x="396" y="73" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            ACTIVE
          </text>
          <text x="24" y="113" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10.5">
            XT-610N TOPCON
          </text>
          <text x="150" y="113" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            610 Wp
          </text>
          <text x="252" y="113" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            22.6%
          </text>
          <text x="396" y="113" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            ACTIVE
          </text>
          <text x="24" y="153" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10.5">
            XT-INV 125KTL
          </text>
          <text x="150" y="153" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            125 kW
          </text>
          <text x="252" y="153" fill="#A1A1AA" fontFamily="Inter, sans-serif" fontSize="10">
            98.9%
          </text>
          <text x="396" y="153" textAnchor="end" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10">
            SPEC PDF
          </text>
          <rect x="24" y="182" width="112" height="20" rx="10" fill="#FFFFFF" />
          <text x="80" y="195" textAnchor="middle" fill="#000000" fontFamily="Inter, sans-serif" fontSize="8.5" fontWeight="600">
            REQUEST MATRIX
          </text>
        </svg>
      )}
    </div>
  );
};
