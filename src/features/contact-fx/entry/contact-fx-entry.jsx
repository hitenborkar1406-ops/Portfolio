import React from 'react';
import { createRoot } from 'react-dom/client';
import TextMorph from '../components/TextMorph';
import EmojiBurst from '../components/EmojiBurst';
import ContactFormCard from '../components/ContactFormCard';

function mountContactFx() {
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
          lineHeight: '1.24em',
          letterSpacing: '-0.02em',
          textAlign: 'center',
        }}
        transition={{ type: 'tween', duration: 0.45, delay: 2.8, ease: 'easeOut' }}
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

