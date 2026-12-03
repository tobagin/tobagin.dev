export const profile = {
  name: 'Thiago Fernandes',
  location: 'Ireland',
  role: 'Software Engineer & Open-Source Maintainer',
  github: 'https://github.com/tobagin',
  linkedin: 'https://www.linkedin.com/in/tobagin/',
  email: undefined as string | undefined, // Set only after owner confirmation.
};

export const categories = ['Systems & Infrastructure', 'Linux Desktop', 'Networking', 'Developer Tools', 'Experimental Research'] as const;

export const skills = [
  { title: 'Systems & infrastructure', text: 'Linux, systemd, Podman, Quadlets and container lifecycle management.' },
  { title: 'Linux application development', text: 'Rust, Vala, GTK4, Libadwaita, CEF, Meson and Flatpak packaging.' },
  { title: 'Networking & protocols', text: 'DNS, DNSSEC, IPv4/IPv6, SSH and experimental console protocols.' },
  { title: 'Software delivery', text: 'Go, TypeScript, Git, GitHub Actions, regression tests and release workflows.' },
];
