const AUTHORS: Record<string, { icon: string; bio: string }> = {
  ian57: { icon: '/logo/ian57.jpg', bio: 'MacGyver V2.0 — <a href="https://www.morere.eu" target="_blank" rel="noopener" class="underline underline-offset-2">www.morere.eu</a>' },
  elluigi: { icon: '/logo/elluigi.jpg', bio: '<a href="https://www.neo-arcadia.com/forum/memberlist.php?mode=viewprofile&u=13356" target="_blank" rel="noopener" class="underline underline-offset-2">RpiTe@M</a>' },
  buddevil: { icon: '/logo/buddevil.jpg', bio: 'Firmware 1.9.9.0' },
  frakasss: { icon: '/logo/frakasss.jpg', bio: 'Programmer ! Taper ! Plus marcher !' },
  'sh4dow.off': { icon: '/logo/sh4dow.jpg', bio: 'Dev <a href="https://sh4dowoff.github.io/Arctic/" target="_blank" rel="noopener" class="underline underline-offset-2">Arctic</a> · <a href="https://blindify.eu" target="_blank" rel="noopener" class="underline underline-offset-2">blindify.eu</a>' },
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
