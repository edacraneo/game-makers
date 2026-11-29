const AUTHORS: Record<string, { icon: string; bio: string }> = {
  ian57: { icon: '/logo/ian57.jpg', bio: 'MacGyver Hawkin !' },
  elluigi: { icon: '/logo/elluigi.jpg', bio: 'Créateur fou !' },
  buddevil: { icon: '/logo/buddevil.jpg', bio: "Echappé de l'asile !" },
  frakasss: { icon: '/logo/frakasss.jpg', bio: 'Taper ! Programmer ! Taper !' },
  'sh4dow.off': { icon: '/logo/sh4dow.jpg', bio: "Dev de l'horreur !" },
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
