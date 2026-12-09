const AUTHORS: Record<string, { icon: string; bio: string }> = {
  ian57: { icon: '/logo/ian57.jpg', bio: 'MacGyver Hawkin' },
  elluigi: { icon: '/logo/elluigi.jpg', bio: 'Créateur tout puissant' },
  buddevil: { icon: '/logo/buddevil.jpg', bio: 'stuck in the 90s' },
  frakasss: { icon: '/logo/frakasss.jpg', bio: 'Programmer ! Taper ! Plus marcher !' },
  'sh4dow.off': { icon: '/logo/sh4dow.jpg', bio: 'Dev Artic' },
};

export function authorIcon(name: string): string | null {
  return AUTHORS[name.toLowerCase()]?.icon ?? null;
}

export const team = [
  { name: 'ian57', ...AUTHORS.ian57 },
  { name: 'eLLuiGi', ...AUTHORS.elluigi },
  { name: 'Frakasss', ...AUTHORS.frakasss },
  { name: 'BudDeviL', ...AUTHORS.buddevil },
  { name: 'Sh4dow.off', ...AUTHORS['sh4dow.off'] },
];
