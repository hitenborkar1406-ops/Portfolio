import React from 'react';
import { createRoot } from 'react-dom/client';
import EmojiBurst from '../components/EmojiBurst';
import ContactFormCard from '../components/ContactFormCard';

function mountContactFx() {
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

