export type PackType = 'clicky' | 'tactile' | 'linear' | 'thock' | 'creamy'

export interface SoundPack {
  id: string
  name: string
  brand: string
  switchName: string
  type: PackType
  typeLabel: string
  samples: number
  author: string
  license: string
  licenseUrl: string
  source: string
  description: string
  copyright: string
  verified: boolean
  featured: boolean
}

export const packs: SoundPack[] = [
  {
    id: 'cherry-mx-blue',
    name: 'Cherry MX Blue',
    brand: 'Cherry',
    switchName: 'MX Blue',
    type: 'clicky',
    typeLabel: 'Clicky',
    samples: 99,
    author: 'Shreyas',
    license: 'MIT',
    licenseUrl: 'https://github.com/Shreyas0047/linux-mech-keys/blob/main/LICENSE',
    source: 'https://github.com/Shreyas0047/linux-mech-keys',
    description: 'Crisp clicky Cherry MX Blue switches, recorded per key.',
    copyright: 'Copyright (c) 2026 Shreyas',
    verified: true,
    featured: true,
  },
  {
    id: 'cherry-mx-brown',
    name: 'Cherry MX Brown',
    brand: 'Cherry',
    switchName: 'MX Brown',
    type: 'tactile',
    typeLabel: 'Tactile',
    samples: 99,
    author: 'Shreyas',
    license: 'MIT',
    licenseUrl: 'https://github.com/Shreyas0047/linux-mech-keys/blob/main/LICENSE',
    source: 'https://github.com/Shreyas0047/linux-mech-keys',
    description: 'Subtle tactile Cherry MX Brown switches, recorded per key.',
    copyright: 'Copyright (c) 2026 Shreyas',
    verified: true,
    featured: true,
  },
  {
    id: 'topre-purple-hybrid',
    name: 'Topre Purple Hybrid',
    brand: 'Topre',
    switchName: 'Purple Hybrid',
    type: 'thock',
    typeLabel: 'Thock',
    samples: 99,
    author: 'Shreyas',
    license: 'MIT',
    licenseUrl: 'https://github.com/Shreyas0047/linux-mech-keys/blob/main/LICENSE',
    source: 'https://github.com/Shreyas0047/linux-mech-keys',
    description: 'Deep electro-capacitive Topre thock, recorded per key.',
    copyright: 'Copyright (c) 2026 Shreyas',
    verified: true,
    featured: true,
  },
  {
    id: 'gravastar-v75',
    name: 'GravaStar V75',
    brand: 'GravaStar',
    switchName: 'V75',
    type: 'creamy',
    typeLabel: 'Creamy',
    samples: 208,
    author: 'Chris Brodie',
    license: 'MIT',
    licenseUrl: 'https://opensource.org/license/mit',
    source: 'https://mechvibes.com/sound-packs/gravastar-v75-ploszy-asmr-rip',
    description:
      'GravaStar V75, pack by Chris Brodie, recording by Ploszy. Converted from the exact Mechvibes V2 pack.',
    copyright: 'Copyright (c) 2026 Chris Brodie',
    verified: true,
    featured: true,
  },
  {
    id: 'ibm-buckling-spring',
    name: 'IBM Buckling Spring',
    brand: 'IBM',
    switchName: 'Buckling Spring',
    type: 'clicky',
    typeLabel: 'Clicky',
    samples: 12,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Iconic IBM buckling-spring clack.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: true,
  },
  {
    id: 'kailh-box-navy',
    name: 'Kailh Box Navy',
    brand: 'Kailh',
    switchName: 'Box Navy',
    type: 'clicky',
    typeLabel: 'Clicky',
    samples: 12,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Heavy, loud Kailh Box Navy click-bar switches.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: true,
  },
  {
    id: 'gateron-ink-red',
    name: 'Gateron Ink Red',
    brand: 'Gateron',
    switchName: 'Ink Red',
    type: 'linear',
    typeLabel: 'Linear',
    samples: 12,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Smooth Gateron Ink Red linear switches.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: false,
  },
  {
    id: 'gateron-turquoise-tealios',
    name: 'Gateron Turquoise Tealios',
    brand: 'Gateron',
    switchName: 'Turquoise Tealios',
    type: 'linear',
    typeLabel: 'Linear',
    samples: 12,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Smooth, high-pitched Gateron Turquoise Tealios linears.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: false,
  },
  {
    id: 'novelkeys-cream',
    name: 'NovelKeys Cream',
    brand: 'NovelKeys',
    switchName: 'Cream',
    type: 'linear',
    typeLabel: 'Linear',
    samples: 12,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Classic creamy, thocky NovelKeys Cream linears.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: false,
  },
  {
    id: 'alps-skcm-blue',
    name: 'Alps SKCM Blue',
    brand: 'Alps',
    switchName: 'SKCM Blue',
    type: 'clicky',
    typeLabel: 'Clicky',
    samples: 13,
    author: 'tplai',
    license: 'MIT',
    licenseUrl: 'https://github.com/tplai/kbsim/blob/master/LICENSE.md',
    source: 'https://github.com/tplai/kbsim',
    description: 'Vintage Alps SKCM Blue clicky switches.',
    copyright: 'Copyright (c) Thomas Lai',
    verified: true,
    featured: false,
  },
  {
    id: 'aula-f75-max',
    name: 'AULA F75 Max',
    brand: 'AULA',
    switchName: 'Leobog Reaper',
    type: 'linear',
    typeLabel: 'Linear',
    samples: 61,
    author: 'samuel quiceno (SL4RZX)',
    license: 'CC0-1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://mechvibes.com/sound-packs/aula-f75-max-leobog-reaper-switch-2',
    description:
      'AULA F75 Max with Leobog Reaper switches, by SL4RZX (samuel quiceno). Converted from the exact Mechvibes V2 pack.',
    copyright: 'CC0 1.0 Universal (public domain dedication)',
    verified: true,
    featured: false,
  },
]

export const defaultPackId = 'cherry-mx-blue'
export const featuredPacks = packs.filter((pack) => pack.featured)

const packsById = new Map(packs.map((pack) => [pack.id, pack]))

export function getPack(id: string): SoundPack {
  return packsById.get(id) ?? packs[0]
}
