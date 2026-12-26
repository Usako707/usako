import type { ReactNode } from "react";
import type { IllustrationArticle } from "@/app/_content/articles";

// Illustrations decoratives des cartes, reprises de la maquette "grille de
// cartes" validee. Purement visuelles : masquees aux lecteurs d'ecran.
const dessins: Record<IllustrationArticle, ReactNode> = {
  creation: (
    <>
      <rect width="560" height="220" fill="#efe7fb"/>
      <circle cx="470" cy="40" r="90" fill="#e2d5f6"/>
      <circle cx="70" cy="200" r="70" fill="#e6dcf7"/>
      <rect x="150" y="34" width="260" height="166" rx="14" fill="#fff" stroke="#d9cbea"/>
      <path d="M150 48a14 14 0 0 1 14-14h232a14 14 0 0 1 14 14v16H150z" fill="#f3ecfb"/>
      <circle cx="168" cy="49" r="4" fill="#c4b5fd"/><circle cx="182" cy="49" r="4" fill="#c4b5fd"/><circle cx="196" cy="49" r="4" fill="#c4b5fd"/>
      <rect x="172" y="84" width="120" height="12" rx="6" fill="#4c2a8a"/>
      <rect x="172" y="106" width="170" height="8" rx="4" fill="#d9ccef"/>
      <rect x="172" y="122" width="140" height="8" rx="4" fill="#d9ccef"/>
      <rect x="172" y="146" width="78" height="24" rx="12" fill="#5b2ea6"/>
      <rect x="312" y="84" width="76" height="86" rx="10" fill="#f3ecfb" stroke="#e2d5f6"/>
      <circle cx="350" cy="116" r="16" fill="#c4b5fd"/>
      <path d="M326 160c4-14 14-20 24-20s20 6 24 20" fill="#ddd6fe"/>
    </>
  ),
  refonte: (
    <>
      <rect width="560" height="220" fill="#efe7fb"/>
      <circle cx="90" cy="30" r="80" fill="#e6dcf7"/>
      <circle cx="500" cy="210" r="80" fill="#e2d5f6"/>
      <rect x="96" y="46" width="170" height="140" rx="12" fill="#fff" stroke="#d9cbea" opacity=".9"/>
      <rect x="112" y="64" width="138" height="46" rx="6" fill="#e6e0ee"/>
      <rect x="112" y="122" width="90" height="7" rx="3.5" fill="#cfc6dc"/>
      <rect x="112" y="137" width="120" height="7" rx="3.5" fill="#cfc6dc"/>
      <rect x="112" y="152" width="70" height="7" rx="3.5" fill="#cfc6dc"/>
      <path d="M282 112h34" stroke="#5b2ea6" strokeWidth="3" strokeLinecap="round"/>
      <path d="m308 102 10 10-10 10" stroke="#5b2ea6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <rect x="332" y="34" width="150" height="160" rx="14" fill="#fff" stroke="#c4b5fd" strokeWidth="1.5"/>
      <rect x="348" y="50" width="118" height="58" rx="8" fill="#ddd6fe"/>
      <rect x="348" y="120" width="80" height="10" rx="5" fill="#4c2a8a"/>
      <rect x="348" y="138" width="112" height="7" rx="3.5" fill="#d9ccef"/>
      <rect x="348" y="152" width="92" height="7" rx="3.5" fill="#d9ccef"/>
      <rect x="348" y="168" width="52" height="14" rx="7" fill="#5b2ea6"/>
    </>
  ),
  seo: (
    <>
      <rect width="560" height="220" fill="#efe7fb"/>
      <circle cx="480" cy="190" r="90" fill="#e2d5f6"/>
      <path d="M40 190 150 70l60 70 50-50 110 100z" fill="#e2d5f6"/>
      <path d="M300 190 400 100l120 90z" fill="#ddd6fe"/>
      <rect x="120" y="44" width="250" height="46" rx="23" fill="#fff" stroke="#d9cbea"/>
      <circle cx="146" cy="67" r="9" fill="none" stroke="#5b2ea6" strokeWidth="2.5"/>
      <path d="m153 74 6 6" stroke="#5b2ea6" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="172" y="62" width="120" height="9" rx="4.5" fill="#d9ccef"/>
      <g transform="translate(392 62)">
      <path d="M0 44C0 18 16 0 36 0s36 18 36 44c0 26-36 62-36 62S0 70 0 44z" fill="#5b2ea6"/>
      <circle cx="36" cy="42" r="14" fill="#fdf8f1"/>
      </g>
      <rect x="150" y="118" width="190" height="62" rx="12" fill="#fff" stroke="#d9cbea"/>
      <rect x="166" y="132" width="70" height="9" rx="4.5" fill="#4c2a8a"/>
      <g fill="#e0a21a"><path d="m172 154 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/><path d="m190 154 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/><path d="m208 154 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/><path d="m226 154 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/><path d="m244 154 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></g>
      <rect x="262" y="156" width="60" height="7" rx="3.5" fill="#d9ccef"/>
    </>
  ),
  performance: (
    <>
      <rect width="560" height="220" fill="#efe7fb"/>
      <circle cx="80" cy="200" r="80" fill="#e6dcf7"/>
      <circle cx="500" cy="20" r="70" fill="#e2d5f6"/>
      <rect x="130" y="36" width="300" height="160" rx="14" fill="#fff" stroke="#d9cbea"/>
      <path d="M196 150a84 84 0 0 1 168 0" fill="none" stroke="#efe7fb" strokeWidth="16" strokeLinecap="round"/>
      <path d="M196 150a84 84 0 0 1 140-62" fill="none" stroke="#5b2ea6" strokeWidth="16" strokeLinecap="round"/>
      <path d="M280 150 330 104" stroke="#4c2a8a" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="280" cy="150" r="9" fill="#4c2a8a"/>
      <rect x="236" y="170" width="88" height="9" rx="4.5" fill="#d9ccef"/>
      <g transform="translate(404 128)">
      <circle cx="26" cy="26" r="26" fill="#f3ecfb" stroke="#c4b5fd"/>
      <path d="M26 14v12l8 5" stroke="#5b2ea6" strokeWidth="3" strokeLinecap="round" fill="none"/>
      </g>
    </>
  ),
};

export function IllustrationCarte({ nom }: { nom: IllustrationArticle }) {
  return (
    <svg
      viewBox="0 0 560 220"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {dessins[nom]}
    </svg>
  );
}
