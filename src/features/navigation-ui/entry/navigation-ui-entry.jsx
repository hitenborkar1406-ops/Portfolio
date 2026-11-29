import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import TubelightNavbar from '../components/TubelightNavbar';
import CommandMenu from '../components/CommandMenu';
import FloatingDock from '../components/FloatingDock';

const Icon = ({ d }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const NAV_ITEMS = [
  { name: 'Projects', url: '#projects', sectionId: 'projects', icon: <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" /> },
  { name: 'Stack', url: '#skills', sectionId: 'my-stack', icon: <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /> },
  { name: 'Profiles', url: '#profiles', sectionId: 'profiles', icon: <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /> },
  { name: 'Awards', url: '#achievements', sectionId: 'achievements', icon: <Icon d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.21 13.89L7 23l5-3 5 3-1.21-9.12" /> },
  { name: 'About', url: '#about', sectionId: 'about', icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /> },
  { name: 'Resume', url: 'assets/downloads/HITEN_RESUME.pdf?v=20261124', external: true, icon: <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8" /> },
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function NavigationShell() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const commands = [
    { id: 'go-hero', group: 'Navigate', label: 'Top / Hero', description: 'Hiten Borkar overview', shortcut: 'G H', icon: <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />, run: () => scrollToId('hero') },
    { id: 'go-projects', group: 'Navigate', label: 'Featured Projects', description: 'Smart City Traffic & Smart IV Drip', shortcut: 'G P', icon: <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" />, run: () => scrollToId('projects') },
    { id: 'go-stack', group: 'Navigate', label: 'My Stack', description: 'Spiral tech showcase', shortcut: 'G S', icon: <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" />, run: () => scrollToId('my-stack') },
    { id: 'go-profiles', group: 'Navigate', label: 'Profiles & Activity', description: 'GitHub, LinkedIn, LeetCode heatmaps', icon: <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />, run: () => scrollToId('profiles') },
    { id: 'go-awards', group: 'Navigate', label: 'Achievements', description: 'Hacksagon 2026 & Ideathon', icon: <Icon d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" />, run: () => scrollToId('achievements') },
    { id: 'go-about', group: 'Navigate', label: 'About & Credentials', description: 'Education, 6G Research & Certs', icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />, run: () => scrollToId('about') },
    { id: 'go-contact', group: 'Navigate', label: 'Contact', description: 'Email, social links & QR', icon: <Icon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />, run: () => scrollToId('contact') },
    {
      id: 'act-email',
      group: 'Quick Actions',
      label: 'Copy Email Address',
      description: 'hitenborkar1406@gmail.com',
      shortcut: 'C E',
      icon: <Icon d="M8 4v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.242a2 2 0 0 0-.602-1.43L16.083 2.57A2 2 0 0 0 14.685 2H10a2 2 0 0 0-2 2z" />,
      run: () => navigator.clipboard?.writeText('hitenborkar1406@gmail.com'),
    },
    {
      id: 'act-resume',
      group: 'Quick Actions',
      label: 'Open Resume (PDF)',
      description: 'HITEN_RESUME.pdf',
      shortcut: 'R',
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

  const dockItems = [
    { title: 'GitHub', href: 'https://github.com/hitenborkar1406-ops', external: true, icon: <Icon d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77" /> },
    { title: 'LinkedIn', href: 'https://www.linkedin.com/in/hiten-borkar-153a29326', external: true, icon: <Icon d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /> },
    { title: 'LeetCode', href: 'https://leetcode.com/u/Hiten-1406/', external: true, icon: <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" /> },
    { title: 'Resume', href: 'assets/downloads/HITEN_RESUME.pdf?v=20261124', external: true, icon: <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /> },
    { title: 'Command (⌘K)', onClick: () => setCmdOpen(true), icon: <Icon d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" /> },
    { title: 'Top ↑', onClick: () => scrollToId('hero'), icon: <Icon d="M12 19V5M5 12l7-7 7 7" /> },
  ];

  return (
    <>
      <TubelightNavbar items={NAV_ITEMS} onOpenCommandMenu={() => setCmdOpen(true)} />
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} actions={commands} />
            <div className="ok-floating-dock-anchor">
              <FloatingDock items={dockItems} />
            </div>
          </>,
          document.body
        )}
    </>
  );
}

function mountNavigationUi() {
  const mount = document.getElementById('tubelightNavMount');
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
