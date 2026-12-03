export const profile = {
  name: 'Thiago Fernandes',
  location: 'Ireland',
  role: 'Software Engineer & Open-Source Maintainer',
  github: 'https://github.com/tobagin',
  flathub: 'https://flathub.org/en/apps/collection/developer/Thiago%20Fernandes',
  linkedin: 'https://www.linkedin.com/in/tobagin/',
  devto: 'https://dev.to/tobagin',
  mastodon: 'https://mastodon.social/@tobagin',
  bluesky: 'https://bsky.app/profile/tobagin.bsky.social',
  youtube: 'https://www.youtube.com/@tobagin',
  threads: 'https://www.threads.com/@dinotobagin',
  instagram: 'https://www.instagram.com/dinotobagin/',
  kofi: 'https://ko-fi.com/tobagin',
  email: undefined as string | undefined, // Set only after owner confirmation.
};

export interface SocialLink {
  id: 'linkedin' | 'github' | 'flathub' | 'devto' | 'mastodon' | 'bluesky' | 'youtube' | 'threads' | 'instagram' | 'kofi';
  label: string;
  handle: string;
  url: string;
  group: 'primary' | 'social' | 'support';
  rel?: string;
}

export const socials: SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'linkedin.com/in/tobagin', url: profile.linkedin, group: 'primary' },
  { id: 'github', label: 'GitHub', handle: '@tobagin', url: profile.github, group: 'primary' },
  { id: 'flathub', label: 'Flathub', handle: '8 published Linux apps', url: profile.flathub, group: 'primary' },
  { id: 'devto', label: 'DEV Community', handle: 'dev.to/tobagin', url: profile.devto, group: 'social' },
  { id: 'mastodon', label: 'Mastodon', handle: '@tobagin@mastodon.social', url: profile.mastodon, group: 'social', rel: 'me' },
  { id: 'bluesky', label: 'Bluesky', handle: '@tobagin.bsky.social', url: profile.bluesky, group: 'social' },
  { id: 'youtube', label: 'YouTube', handle: 'youtube.com/@tobagin', url: profile.youtube, group: 'social' },
  { id: 'threads', label: 'Threads', handle: '@dinotobagin', url: profile.threads, group: 'social' },
  { id: 'instagram', label: 'Instagram', handle: '@dinotobagin', url: profile.instagram, group: 'social' },
  { id: 'kofi', label: 'Ko-fi', handle: 'ko-fi.com/tobagin', url: profile.kofi, group: 'support' },
];

export const categories = ['Systems & Infrastructure', 'Linux Desktop', 'Networking', 'Developer Tools', 'Experimental Research'] as const;

export const skills = [
  { title: 'Systems & infrastructure', text: 'Linux, systemd, Podman, Quadlets and container lifecycle management.' },
  { title: 'Linux application development', text: 'Rust, Vala, GTK4, Libadwaita, CEF, Meson and Flatpak packaging.' },
  { title: 'Networking & protocols', text: 'DNS, DNSSEC, IPv4/IPv6, SSH and experimental console protocols.' },
  { title: 'Software delivery', text: 'Go, C/C++, TypeScript, Git, GitHub Actions, regression tests and release workflows.' },
];
