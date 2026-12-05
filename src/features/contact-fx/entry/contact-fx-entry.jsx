import React from 'react';
import { createRoot } from 'react-dom/client';
import TextMorph from '../components/TextMorph';
import EmojiBurst from '../components/EmojiBurst';
import BlackHole from '../components/BlackHole';
import ContactFormCard from '../components/ContactFormCard';

function mountContactFx() {
  const bhMount = document.getElementById('contactBlackHoleMount');
  if (bhMount && !bhMount.dataset.mounted) {
    bhMount.dataset.mounted = 'true';
    createRoot(bhMount).render(
      <BlackHole
        showCenter={true}
        centre={{ voidRadius: 34, voidX: 50, voidY: 50 }}
        particleCount={680}
        particleSize={6}
        colors={['#F5C36C', '#38BDF8', '#FFFFFF']}
        outerRadius={68}
        tilt={22}
        tiltSideway={165}
        trail={40}
        orbitSpeed={4}
        pullSpeed={1}
      />
    );
  }

  const tmMount = document.getElementById('contactTextMorphMount');
  if (tmMount && !tmMount.dataset.mounted) {
    tmMount.dataset.mounted = 'true';
    createRoot(tmMount).render(
      <TextMorph
        words={"Let's Talk\nOpen to SDE Roles\nLet's Build Together"}
        color="#F8F5EF"
        font={{
          fontFamily: '"Playfair Display", "Cinzel", Georgia, serif',
          fontSize: 'var(--text-section, clamp(2.1rem, 1.6rem + 1.8vw, 3.4rem))',
          fontWeight: 700,
          lineHeight: '1.1em',
          letterSpacing: '-0.02em',
          textAlign: 'center',
        }}
        transition={{ type: 'tween', duration: 0.9, delay: 2.2, ease: 'easeInOut' }}
      />
    );
  }

  const ebMount = document.getElementById('contactEmojiBurstMount');
  if (ebMount && !ebMount.dataset.mounted) {
    ebMount.dataset.mounted = 'true';
    createRoot(ebMount).render(
      <EmojiBurst
        label="hitenborkar1406@gmail.com"
        copiedLabel="Copied! ✓"
        copyText="hitenborkar1406@gmail.com"
        emojis="⚡,✨,🚀,💛,🔥,💻,⭐"
        burstCount={16}
        power={11}
        spread={58}
        gravity={4}
        emojiSize={18}
      />
    );
  }

  const formMount = document.getElementById('contactFormMount');
  if (formMount && !formMount.dataset.mounted) {
    formMount.dataset.mounted = 'true';
    createRoot(formMount).render(<ContactFormCard />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountContactFx);
} else {
  mountContactFx();
}

