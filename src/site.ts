// One place for site-wide settings: name, navigation, topics, tools and socials.
// Edit this file to change what shows up in the header, footer and home page.

export const site = {
  name: 'Gabriel Dias',
  title: 'Network Studies',
  description:
    'Study notes on networking, security and open-source tools — CCNP Enterprise, labs and everything in between.',
};

export const topics = [
  {
    slug: 'networking',
    title: 'Networking',
    blurb: 'Routing, switching, data center and the CCNP Enterprise track (ENCOR / ENARSI).',
  },
  {
    slug: 'security',
    title: 'Security',
    blurb: 'Network security, hardening and the defensive side of the stack.',
  },
  {
    slug: 'opensource',
    title: 'Open Source Tools',
    blurb: 'Monitoring, labbing and automation with tools anyone can run.',
  },
] as const;

export type TopicSlug = (typeof topics)[number]['slug'];

export const nav = [
  { label: 'Home', href: '/' },
  ...topics.map((t) => ({ label: t.title, href: `/topics/${t.slug}` })),
  { label: 'About', href: '/about' },
];

export const tools = [
  { name: 'Cisco Learning Network', href: 'https://learningnetwork.cisco.com/s/ccnp-enterprise', img: '/imgs/cisco_lg.png' },
  { name: 'EVE-NG', href: 'https://www.eve-ng.net/', img: '/imgs/eve_lg.jpg' },
  { name: 'LibreNMS', href: 'https://www.librenms.org/', img: '/imgs/librenms_lg.jpg' },
  { name: 'CBT Nuggets', href: 'https://www.cbtnuggets.com/', img: '/imgs/cbt_lg.jpg' },
];

export const socials = [
  { name: 'GitHub', href: 'https://github.com/gabisan-11/' },
  { name: 'X', href: 'https://x.com/Gabi_San11' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/gabrieldias-armamar/' },
];
