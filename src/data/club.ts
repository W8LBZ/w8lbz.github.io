// Facts used on more than one page. Change them here, not in the pages.

export const club = {
  // The pilot at w8lbz.github.io: noindex plus a banner pointing at w8lbz.org. Set false at cutover.
  pilot: true,
  name: 'Sandusky Radio Experimental League',
  short: 'SREL',
  call: 'W8LBZ',
  founded: 1932,
  address: '2909 W. Perkins Ave, Sandusky, OH 44870',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=2909+W+Perkins+Ave+Sandusky+OH+44870',
  membersUrl: 'https://minutes.w8lbz.org/',
  calendarUrl: 'https://minutes.w8lbz.org/calendar/public',
};

export const social = [
  { name: 'Discord', url: 'https://discord.com/invite/unjpwacfYP', icon: 'discord' },
  { name: 'Facebook', url: 'https://www.facebook.com/groups/w8lbz/', icon: 'facebook' },
  { name: 'GitHub', url: 'https://github.com/W8LBZ', icon: 'github' },
] as const;

export const repeaters = [
  { band: '2 m', output: '146.655', input: '146.055', offset: '−0.6 MHz', tone: '110.9', since: 1976, site: 'Clubhouse', id: 'two-meter' },
  { band: '70 cm', output: '444.375', input: '449.375', offset: '+5 MHz', tone: '110.9', since: 1990, site: 'Erie County EMA, Columbus Ave', id: 'seventy-cm' },
  { band: '6 m', output: '53.350', input: '52.350', offset: '−1 MHz', tone: '107.2', since: 1998, site: 'Clubhouse', id: 'six-meter' },
];

// The week at a glance. `day` is shown as written.
export const weekly = [
  { day: 'Mon', title: '80-meter net', when: '8:00 PM', where: '3.890 MHz', note: 'Everyone welcome to check in, member or not.' },
  { day: 'Wed', title: 'North Central Ohio Info & Traffic Net', when: '10:15 AM', where: '146.655 repeater, 110.9 Hz', note: 'Part of the KA8VDW linked repeater system.' },
  { day: 'Thu', title: 'Club meeting', when: '7:30 PM', where: 'The clubhouse', note: 'Open to the public. Members start arriving around 7.' },
];

export const monthly = [
  { when: 'First Monday, 6:00 PM', title: 'License exams (VE testing)', where: 'The clubhouse', note: 'Walk-ins welcome, $15 fee.', href: '/licensing/' },
  { when: 'Second Sunday, 1:00 PM', title: 'Fox hunt', where: 'Starts at the clubhouse, 146.565 MHz', note: 'No sign-up. Food afterwards.', href: '/events/#fox-hunt' },
];
