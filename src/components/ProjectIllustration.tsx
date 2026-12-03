import { motion, useReducedMotion } from 'framer-motion';

interface ProjectIllustrationProps {
  slug: string;
  title: string;
}

const floatTransition = {
  duration: 3.2,
  repeat: Infinity,
  repeatType: 'reverse' as const,
  ease: 'easeInOut' as const,
};

function FoodSharingScene({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Food donations moving through AI matching to community kitchens">
      <defs>
        <radialGradient id="food-glow">
          <stop stopColor="rgb(var(--accent))" stopOpacity=".24" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="food-route" x1="0" x2="1">
          <stop stopColor="#e9a86b" />
          <stop offset=".5" stopColor="rgb(var(--accent))" />
          <stop offset="1" stopColor="#b6a2ff" />
        </linearGradient>
      </defs>
      <circle cx="320" cy="197" r="152" fill="url(#food-glow)" />
      <path d="M92 205H548" stroke="rgb(var(--ink-primary))" strokeOpacity=".12" strokeDasharray="3 8" />
      <motion.path
        d="M145 205H274M366 205H495"
        fill="none"
        stroke="url(#food-route)"
        strokeWidth="2.5"
        strokeDasharray="7 9"
        animate={animate ? { strokeDashoffset: [0, -32] } : undefined}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
      />
      <path d="m265 199 9 6-9 6M486 199l9 6-9 6" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <motion.g animate={animate ? { y: [0, -6, 0] } : undefined} transition={floatTransition}>
        <rect x="54" y="130" width="118" height="148" rx="20" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
        <circle cx="113" cy="184" r="31" fill="#e9a86b" fillOpacity=".15" />
        <path d="M88 188h50c-2 17-11 25-25 25s-23-8-25-25Z" fill="#e9a86b" />
        <path d="M92 184c4-13 12-19 21-19 11 0 19 7 22 19M111 166c-2-9 2-15 10-18" fill="none" stroke="#f3c38e" strokeWidth="3" strokeLinecap="round" />
        <path d="M102 178c2-3 5-3 7 0m8 0c2-3 5-3 7 0" fill="none" stroke="#f3c38e" strokeWidth="2" strokeLinecap="round" />
        <text x="113" y="239" textAnchor="middle" fill="rgb(var(--ink-primary))" fontSize="11" fontWeight="600">FOOD DONOR</text>
        <text x="113" y="256" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="9">Surplus meals</text>
      </motion.g>

      <motion.g animate={animate ? { scale: [1, 1.045, 1] } : undefined} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '320px 202px' }}>
        <circle cx="320" cy="202" r="52" fill="rgb(var(--bg-elevated))" stroke="rgb(var(--accent))" strokeOpacity=".42" />
        <circle cx="320" cy="202" r="41" fill="rgb(var(--accent))" fillOpacity=".12" />
        <path d="M320 174v56m-20-38 40 20m0-20-40 20" stroke="rgb(var(--accent))" strokeOpacity=".6" strokeWidth="1.5" />
        <circle cx="320" cy="202" r="9" fill="rgb(var(--accent))" />
        <circle cx="320" cy="177" r="4" fill="rgb(var(--ink-primary))" />
        <circle cx="298" cy="214" r="4" fill="rgb(var(--ink-primary))" />
        <circle cx="342" cy="214" r="4" fill="rgb(var(--ink-primary))" />
        <text x="320" y="277" textAnchor="middle" fill="rgb(var(--accent))" fontSize="10" fontWeight="600" letterSpacing="1.2">AI MATCHING</text>
      </motion.g>

      <motion.g animate={animate ? { y: [0, 5, 0] } : undefined} transition={{ ...floatTransition, delay: 0.3 }}>
        <rect x="468" y="130" width="118" height="148" rx="20" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
        <circle cx="527" cy="184" r="31" fill="rgb(var(--accent))" fillOpacity=".14" />
        <path d="M506 184h42v27h-42zM502 184l25-19 25 19M518 211v-15h10v15" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M515 179h4m7 0h4m7 0h4" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" />
        <text x="527" y="239" textAnchor="middle" fill="rgb(var(--ink-primary))" fontSize="10" fontWeight="600">COMMUNITY</text>
        <text x="527" y="256" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="9">NGOs · kitchens</text>
      </motion.g>
      <motion.g animate={animate ? { x: [0, 36, 0], opacity: [.3, 1, .3] } : undefined} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}>
        <circle cx="208" cy="205" r="4" fill="#f3c38e" />
      </motion.g>
      <motion.g animate={animate ? { x: [0, 36, 0], opacity: [.3, 1, .3] } : undefined} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 1.1 }}>
        <circle cx="414" cy="205" r="4" fill="rgb(var(--accent))" />
      </motion.g>
      <text x="320" y="344" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="10" letterSpacing="2">RESCUE · MATCH · SHARE</text>
    </svg>
  );
}

function GreenGuardScene({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Civic waste reporting and smart monitoring creating a cleaner neighborhood">
      <defs>
        <radialGradient id="green-glow">
          <stop stopColor="#85c99a" stopOpacity=".22" />
          <stop offset="1" stopColor="#85c99a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="330" cy="196" r="166" fill="url(#green-glow)" />
      <path d="M68 308h504" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
      <path d="M92 308h456" stroke="#85c99a" strokeOpacity=".28" strokeWidth="2" strokeDasharray="4 8" />

      <motion.g animate={animate ? { y: [0, -5, 0] } : undefined} transition={floatTransition}>
        <rect x="58" y="123" width="142" height="164" rx="18" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
        <rect x="76" y="143" width="106" height="66" rx="10" fill="#85c99a" fillOpacity=".12" />
        <path d="M92 187l17-19 14 12 20-24 24 31" fill="none" stroke="#85c99a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="150" cy="161" r="4" fill="#dca56d" />
        <rect x="77" y="223" width="72" height="6" rx="3" fill="rgb(var(--ink-primary))" fillOpacity=".18" />
        <rect x="77" y="238" width="48" height="5" rx="2.5" fill="rgb(var(--ink-primary))" fillOpacity=".1" />
        <rect x="77" y="256" width="85" height="18" rx="9" fill="#85c99a" fillOpacity=".18" />
        <circle cx="88" cy="265" r="3" fill="#85c99a" />
        <text x="128" y="269" fill="#85c99a" fontSize="8" fontWeight="600">REPORT SENT</text>
      </motion.g>

      <path d="M201 206h76m86 0h80" stroke="rgb(var(--accent))" strokeOpacity=".6" strokeWidth="2" strokeDasharray="5 7" />
      <path d="m268 201 8 5-8 5m168-10 8 5-8 5" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <motion.g animate={animate ? { scale: [1, 1.035, 1] } : undefined} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '320px 202px' }}>
        <circle cx="320" cy="202" r="57" fill="rgb(var(--bg-elevated))" stroke="#85c99a" strokeOpacity=".58" strokeWidth="1.5" />
        <circle cx="320" cy="202" r="44" fill="#85c99a" fillOpacity=".1" />
        <path d="M320 168c-15 0-27 12-27 27 0 20 27 45 27 45s27-25 27-45c0-15-12-27-27-27Z" fill="none" stroke="#85c99a" strokeWidth="2.5" />
        <circle cx="320" cy="195" r="8" fill="#85c99a" fillOpacity=".34" stroke="#85c99a" strokeWidth="2" />
        <path d="M304 221h32m-25 7h18" stroke="rgb(var(--ink-primary))" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
        <text x="320" y="283" textAnchor="middle" fill="rgb(var(--accent))" fontSize="9" fontWeight="600" letterSpacing="1">SMART MONITORING</text>
      </motion.g>

      <motion.g animate={animate ? { y: [0, 5, 0] } : undefined} transition={{ ...floatTransition, delay: 0.5 }}>
        <rect x="448" y="123" width="138" height="164" rx="18" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
        <circle cx="517" cy="176" r="31" fill="#85c99a" fillOpacity=".14" />
        <path d="M501 184h31l-3 26h-25l-3-26Zm-3-7h37m-25-7 6-7 7 7m-12 21v11m8-11v11" fill="none" stroke="#85c99a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M517 170c0-11 8-17 18-17-1 10-7 17-18 17Zm0 0c0-8-5-13-13-14 0 8 5 14 13 14Z" fill="#85c99a" />
        <text x="517" y="237" textAnchor="middle" fill="rgb(var(--ink-primary))" fontSize="10" fontWeight="600">CLEANER STREETS</text>
        <text x="517" y="255" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="9">Resolved locally</text>
      </motion.g>
      <motion.g animate={animate ? { x: [0, 29, 0], opacity: [.2, 1, .2] } : undefined} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
        <circle cx="233" cy="206" r="4" fill="#85c99a" />
      </motion.g>
      <text x="320" y="344" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="10" letterSpacing="2">REPORT · RESPOND · RENEW</text>
    </svg>
  );
}

function VithaiScene({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Smart farming with growing crops, weather insights, and connected field data">
      <defs>
        <radialGradient id="farm-glow">
          <stop stopColor="#e8bd78" stopOpacity=".22" />
          <stop offset="1" stopColor="#e8bd78" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="field" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#89b987" stopOpacity=".3" />
          <stop offset="1" stopColor="#89b987" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <circle cx="423" cy="124" r="124" fill="url(#farm-glow)" />
      <path d="M55 278c111-62 195-70 287-25 87-50 166-48 243 0v55H55v-30Z" fill="url(#field)" />
      <path d="M55 307c116-43 186-44 287-10 80-29 162-28 243 0" fill="none" stroke="#89b987" strokeOpacity=".55" strokeWidth="2" />
      <path d="M76 329c104-27 175-28 266-7 83-18 158-17 222 0" fill="none" stroke="#89b987" strokeOpacity=".35" strokeWidth="2" />

      <motion.g animate={animate ? { y: [0, -5, 0] } : undefined} transition={floatTransition}>
        <circle cx="464" cy="100" r="32" fill="#e8bd78" fillOpacity=".18" />
        <circle cx="464" cy="100" r="18" fill="#e8bd78" />
        <path d="M464 61v-9m0 96v-9m39-39h9m-96 0h9m66-27 7-7m-68 68 7-7m54 0 7 7m-68-68 7 7" stroke="#e8bd78" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      <motion.g animate={animate ? { x: [0, 7, 0] } : undefined} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M111 129c0-12 10-22 22-22 5-17 30-19 38-3 14-1 23 10 23 22 0 13-10 23-23 23h-38c-12 0-22-9-22-20Z" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".18" />
        <path d="m138 159-5 12m26-12-5 12m26-12-5 12" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      <motion.g animate={animate ? { y: [0, -4, 0] } : undefined} transition={{ ...floatTransition, delay: 0.3 }}>
        <path d="M320 287v-77m0 44c-3-18-14-26-29-27 1 17 10 28 29 31Zm0-17c4-18 16-25 31-25-2 17-12 28-31 30Z" fill="none" stroke="#89b987" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M320 287v-46m0 25c-2-12-10-18-20-19 1 12 7 19 20 22Zm0-12c3-12 10-17 21-18-2 11-8 18-21 20Z" fill="#89b987" fillOpacity=".52" />
      </motion.g>
      <path d="M286 283c-4-22-14-34-29-42m96 42c5-20 15-32 31-41" fill="none" stroke="#89b987" strokeOpacity=".65" strokeWidth="2" strokeDasharray="3 7" />

      <motion.g animate={animate ? { y: [0, -3, 0] } : undefined} transition={{ ...floatTransition, delay: 0.7 }}>
        <rect x="426" y="204" width="154" height="88" rx="14" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".16" />
        <circle cx="449" cy="228" r="8" fill="#89b987" fillOpacity=".22" />
        <path d="m445 229 3 3 6-7" fill="none" stroke="#89b987" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <text x="465" y="231" fill="rgb(var(--ink-primary))" fontSize="9" fontWeight="600">FIELD HEALTH</text>
        <text x="443" y="263" fill="rgb(var(--ink-muted))" fontSize="9">Soil moisture</text>
        <text x="554" y="263" textAnchor="end" fill="#89b987" fontSize="10" fontWeight="600">68%</text>
        <rect x="443" y="273" width="118" height="4" rx="2" fill="rgb(var(--ink-primary))" fillOpacity=".1" />
        <motion.g animate={animate ? { scaleX: [.94, 1.075, .94] } : undefined} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: 'left center' }}>
          <rect x="443" y="273" width="80" height="4" rx="2" fill="#89b987" />
        </motion.g>
      </motion.g>
      <text x="320" y="358" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="10" letterSpacing="2">WEATHER · CROPS · INSIGHT</text>
    </svg>
  );
}

function TrustAppScene({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="AI scans an application and verifies its digital security">
      <defs>
        <radialGradient id="trust-glow">
          <stop stopColor="rgb(var(--accent))" stopOpacity=".24" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="327" cy="194" r="160" fill="url(#trust-glow)" />
      <path d="M94 205h150m154 0h150" stroke="rgb(var(--accent))" strokeOpacity=".46" strokeWidth="2" strokeDasharray="5 8" />

      <motion.g animate={animate ? { y: [0, -5, 0] } : undefined} transition={floatTransition}>
        <rect x="78" y="130" width="108" height="146" rx="19" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".16" />
        <rect x="93" y="145" width="78" height="78" rx="17" fill="rgb(var(--accent))" fillOpacity=".15" />
        <path d="M132 160 151 168v16c0 14-8 24-19 29-11-5-19-15-19-29v-16l19-8Z" fill="rgb(var(--accent))" fillOpacity=".23" stroke="rgb(var(--accent))" strokeWidth="2" />
        <path d="m124 184 6 6 11-13" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="101" y="240" width="62" height="5" rx="2.5" fill="rgb(var(--ink-primary))" fillOpacity=".17" />
        <rect x="108" y="253" width="48" height="5" rx="2.5" fill="rgb(var(--ink-primary))" fillOpacity=".1" />
        <text x="132" y="294" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="9" letterSpacing="1">APP DETAILS</text>
      </motion.g>

      <motion.g animate={animate ? { scale: [1, 1.04, 1] } : undefined} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '320px 204px' }}>
        <circle cx="320" cy="204" r="67" fill="rgb(var(--bg-elevated))" stroke="rgb(var(--accent))" strokeOpacity=".45" />
        <circle cx="320" cy="204" r="52" fill="rgb(var(--accent))" fillOpacity=".08" />
        <path d="M320 168 350 180v25c0 23-13 39-30 47-17-8-30-24-30-47v-25l30-12Z" fill="rgb(var(--accent))" fillOpacity=".17" stroke="rgb(var(--accent))" strokeWidth="2.5" />
        <path d="m306 204 10 10 20-23" fill="none" stroke="rgb(var(--accent))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="320" y="277" textAnchor="middle" fill="rgb(var(--accent))" fontSize="9" fontWeight="600" letterSpacing="1.2">AI VERIFICATION</text>
      </motion.g>

      <motion.path
        d="M222 138v132"
        stroke="rgb(var(--accent))"
        strokeWidth="2"
        strokeOpacity=".8"
        animate={animate ? { y: [0, 128, 0], opacity: [.15, .95, .15] } : undefined}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.g animate={animate ? { y: [0, 5, 0] } : undefined} transition={{ ...floatTransition, delay: 0.4 }}>
        <rect x="457" y="141" width="117" height="125" rx="18" fill="rgb(var(--bg-soft))" stroke="rgb(var(--ink-primary))" strokeOpacity=".14" />
        <circle cx="515" cy="178" r="20" fill="#8ecba6" fillOpacity=".17" />
        <path d="m505 178 7 7 14-15" fill="none" stroke="#8ecba6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="515" y="218" textAnchor="middle" fill="#8ecba6" fontSize="10" fontWeight="600">VERIFIED</text>
        <text x="515" y="237" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="8">No impersonation found</text>
        <rect x="480" y="249" width="70" height="3" rx="1.5" fill="#8ecba6" fillOpacity=".3" />
      </motion.g>
      <motion.g animate={animate ? { x: [0, 32, 0], opacity: [.2, 1, .2] } : undefined} transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}>
        <circle cx="238" cy="205" r="4" fill="rgb(var(--accent))" />
      </motion.g>
      <text x="320" y="344" textAnchor="middle" fill="rgb(var(--ink-muted))" fontSize="10" letterSpacing="2">SCAN · VERIFY · PROTECT</text>
    </svg>
  );
}

export function ProjectIllustration({ slug, title }: ProjectIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;

  const scene = (() => {
    switch (slug) {
      case 'pagir-feed-lives':
        return <FoodSharingScene animate={animate} />;
      case 'green-guard':
        return <GreenGuardScene animate={animate} />;
      case 'vithai360':
        return <VithaiScene animate={animate} />;
      case 'trustapp-ai':
        return <TrustAppScene animate={animate} />;
      default:
        return (
          <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label={`${title} conceptual illustration`}>
            <circle cx="320" cy="200" r="70" fill="rgb(var(--accent))" fillOpacity=".12" />
            <path d="M275 200h90m-45-45v90" stroke="rgb(var(--accent))" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
    }
  })();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-full w-full overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-40" aria-hidden="true" />
      <div className="relative z-10 h-full w-full">{scene}</div>
    </motion.div>
  );
}
