// The Top 8. Edit this file to change projects. Keep it free of internal
// network details (IPs, hostnames, domains, usernames): this repo is public.
export const projects = [
  {
    slug: 'proxmox-cluster',
    name: 'Proxmox cluster',
    abbr: 'PVE',
    summary: 'Two-node Proxmox VE cluster running VMs and LXC containers.',
    status: 'Active',
    description: [
      'The core of my homelab is a two-node Proxmox VE cluster. It runs a mix of full virtual machines and lightweight LXC containers, and it is where almost every other project on this page lives.',
      'I use it to practice the things a sysadmin does every day: building and cloning templates, managing storage, taking snapshots before risky changes, and keeping the nodes patched.',
    ],
  },
  {
    slug: 'segmented-network',
    name: 'Segmented home network',
    abbr: 'NET',
    summary: 'Cisco Catalyst 2960X and an EdgeRouter X with three VLANs.',
    status: 'Active',
    description: [
      'A Cisco Catalyst 2960X switch and a Ubiquiti EdgeRouter X, set up in a router-on-a-stick design. The network is split into three VLANs: management, home Wi-Fi, and the homelab.',
      'I wrote firewall rules between the segments and then tested the isolation on purpose, trying to reach things that should be blocked, to confirm the rules do what I think they do.',
    ],
  },
  {
    slug: 'monitoring-stack',
    name: 'Monitoring stack',
    abbr: 'MON',
    summary: 'Prometheus, Grafana, Alertmanager and Portainer in Docker.',
    status: 'Active',
    description: [
      'Prometheus collects metrics, Grafana draws the dashboards, and Alertmanager sends a heads-up when something looks wrong. Portainer gives me a simple view of the containers. All of it runs in Docker.',
      'I wrote host-level alert rules for the basics like disk space, memory, and machines going offline, so I hear about problems before they turn into outages.',
    ],
  },
  {
    slug: 'freeipa',
    name: 'FreeIPA identity',
    abbr: 'IPA',
    summary: 'Rocky Linux 9 VM running FreeIPA with integrated DNS.',
    status: 'Active',
    description: [
      'A Rocky Linux 9 virtual machine running FreeIPA, with its built-in DNS, to give the lab central identity for Linux machines. One place for users, groups, and access rules instead of accounts scattered across hosts.',
      'It was a good lesson in how much of identity management is really DNS and time sync getting along.',
    ],
  },
  {
    slug: 'active-directory-lab',
    name: 'Active Directory lab',
    abbr: 'AD',
    summary: 'Windows Server 2025 domain controller, Windows 11 client join next.',
    status: 'In progress',
    description: [
      'A Windows Server 2025 domain controller, so I can learn the Microsoft side of identity that most offices run on. DNS forwarding is set up between it and the FreeIPA server.',
      'Next up is joining a Windows 11 client to the domain and practicing group policy and user management.',
    ],
  },
  {
    slug: 'thinkpad-mgmt',
    name: 'ThinkPad management panel',
    abbr: 'T440',
    summary: 'A rebuilt T440p on Fedora Sway, used as a management workstation.',
    status: 'Active',
    description: [
      'A ThinkPad T440p from Goodwill, rebuilt on Fedora Sway and now a dedicated management workstation that sits on the management network.',
      'It is riced with a custom theme, and the dotfiles are managed with GNU Stow so I can rebuild the setup on any machine in minutes.',
    ],
  },
  {
    slug: 'homelab-docs',
    name: 'Homelab docs vault',
    abbr: 'DOC',
    summary: 'Obsidian vault documenting every session and 22+ incidents.',
    status: 'Active',
    description: [
      'An Obsidian vault where I write up every homelab session, plus more than 22 troubleshooting incidents: what broke, how I found the cause, and how I fixed it.',
      'The vault is versioned in Git and synced between my machines. Writing things down is the habit I most want to carry into a sysadmin job.',
    ],
  },
  {
    slug: 'this-blog',
    name: 'This blog',
    abbr: 'WEB',
    summary: 'A MySpace-style blog built with React and Vite on Render.',
    status: 'Active',
    description: [
      'The site you are looking at. React and Vite, deployed as a static site on Render, with posts written as plain Markdown files in the repo.',
      'The code is security-scanned before every deploy: dependency audit, lint, secret scan, and strict response headers.',
    ],
  },
]
