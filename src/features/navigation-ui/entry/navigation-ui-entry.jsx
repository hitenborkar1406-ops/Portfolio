import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import CommandMenu from '../components/CommandMenu';
import { copyToClipboard } from '../../../shared/clipboard';

const Icon = ({ d }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

function scrollToId(id) {
  if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView();
  else window.location.hash = id;
}

function NavigationShell() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (!cmdOpen && document.querySelector('dialog[open], .kss-root.is-open, .ach-lightbox')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdOpen) document.querySelector('.cmd-backdrop')?.close();
        setCmdOpen(!cmdOpen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cmdOpen]);

  const commands = [
    { id: 'go-hero', group: 'Navigate', label: 'Home', description: 'Hiten Borkar overview', icon: <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />, run: () => scrollToId('hero') },
    { id: 'go-projects', group: 'Navigate', label: 'Featured Projects & Systems', description: 'Smart City Traffic & Smart IV Drip', icon: <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" />, run: () => scrollToId('projects') },
    { id: 'go-stack', group: 'Navigate', label: 'My Stack', description: 'Technical Arsenal', icon: <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" />, run: () => scrollToId('my-stack') },
    { id: 'go-profiles', group: 'Navigate', label: 'Profiles & Activity', description: 'GitHub, LinkedIn, LeetCode heatmaps', icon: <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />, run: () => scrollToId('profiles') },
    { id: 'go-awards', group: 'Navigate', label: 'Achievements', description: 'Hacksagon 2026 & Ideathon', icon: <Icon d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" />, run: () => scrollToId('achievements') },
    { id: 'go-about', group: 'Navigate', label: 'About & Credentials', description: 'Education, 6G Research & Certs', icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />, run: () => scrollToId('about') },
    { id: 'go-contact', group: 'Navigate', label: 'Contact', description: 'Email, phone and LinkedIn', icon: <Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />, run: () => scrollToId('contact') },
    {
      id: 'act-email',
      group: 'Quick Actions',
      label: 'Copy Email Address',
      description: 'hitenborkar1406@gmail.com',
      icon: <Icon d="M8 4v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.242a2 2 0 0 0-.602-1.43L16.083 2.57A2 2 0 0 0 14.685 2H10a2 2 0 0 0-2 2z" />,
      run: () => {
        void copyToClipboard('hitenborkar1406@gmail.com');
      },
    },
    {
      id: 'act-resume',
      group: 'Quick Actions',
      label: 'Open Resume (PDF)',
      description: 'HITEN_RESUME.pdf',
      icon: <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />,
      run: () => window.open('assets/downloads/HITEN_RESUME.pdf?v=20261124', '_blank', 'noopener'),
    },
    {
      id: 'ext-github',
      group: 'Links',
      label: 'GitHub',
      description: '@hitenborkar1406-ops',
      icon: <Icon d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77" />,
      run: () => window.open('https://github.com/hitenborkar1406-ops', '_blank', 'noopener'),
    },
    {
      id: 'ext-linkedin',
      group: 'Links',
      label: 'LinkedIn',
      description: 'Hiten Borkar',
      icon: <Icon d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />,
      run: () => window.open('https://www.linkedin.com/in/hiten-borkar-153a29326', '_blank', 'noopener'),
    },
    {
      id: 'ext-leetcode',
      group: 'Links',
      label: 'LeetCode',
      description: '@Hiten-1406 · 144 Solved',
      icon: <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
      run: () => window.open('https://leetcode.com/u/Hiten-1406/', '_blank', 'noopener'),
    },
  ];

  return (
    <>
      <button className="command-trigger" type="button" onClick={() => setCmdOpen(true)}
        aria-label="Search commands" title="Search commands (Ctrl or ⌘ + K)" aria-haspopup="dialog">
        <Icon d="M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0" />
      </button>
      {typeof document !== 'undefined' &&
        createPortal(
          <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} actions={commands} />,
          document.body
        )}
    </>
  );
}

function mountNavigationUi() {
  const mount = document.getElementById('commandMount');
  if (mount && !mount.dataset.mounted) {
    mount.dataset.mounted = 'true';
    createRoot(mount).render(<NavigationShell />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountNavigationUi);
} else {
  mountNavigationUi();
}
