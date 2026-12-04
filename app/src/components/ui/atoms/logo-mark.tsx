import { useId } from 'react'
import { cn } from '@/lib/utils'

// Trazos del logo, en las coordenadas del arte original
const EYE = [
  'M265 217C390 125 570 78 767 78C965 78 1150 122 1270 213L1210 216C1100 145 940 104 767 104C590 104 440 145 322 218Z',
  'M265 217C360 300 520 372 692 378C560 350 420 290 322 218Z',
  'M1270 213C1150 310 960 372 755 364C920 345 1090 290 1210 216Z',
]
const LAND = [
  'M652 188L658 168L670 151L691 143L703 152L720 147L735 158L751 158L758 171L743 176L746 188L732 196L725 208L728 218L720 215L712 206L697 207L694 215L704 223L717 228L722 237L713 237L702 230L688 226L675 214L663 206Z',
  'M750 135L776 134L784 142L771 151L757 148Z',
  'M714 238L728 227L745 225L761 233L777 237L798 252L794 266L782 277L778 292L766 301L757 314L746 321L741 338L732 352L724 346L727 326L722 306L724 289L710 276L701 259L705 246Z',
  'M845 182L820 188L812 207L821 225L836 233L846 232Z',
]
const ANDES = 'M710 247L708 261L717 275L729 290L727 308L731 326L729 344'
const RAYS: [number, number, number, number][] = [
  [600, 245, 528, 245], [603, 214, 545, 201], [618, 184, 568, 155], [646, 157, 606, 120], [603, 276, 545, 290], [619, 307, 562, 340], [649, 334, 610, 375], [843, 245, 925, 245], [840, 214, 897, 201], [825, 184, 873, 155], [797, 157, 835, 122], [840, 277, 897, 291], [824, 308, 872, 338], [795, 335, 830, 372], [723, 368, 723, 418], [688, 360, 672, 392], [758, 360, 774, 392],
]

interface LogoMarkProps {
  /** Tamaño: fija el alto o el ancho; la otra medida sigue la proporción */
  className?: string
}

/** Ojo con globo terráqueo. Es decorativo: el nombre accesible lo da el texto que lo acompaña. */
export function LogoMark({ className }: LogoMarkProps) {
  const id = useId()
  const steel = `${id}-steel`
  const ocean = `${id}-ocean`
  const shine = `${id}-shine`
  const globe = `${id}-globe`
  return (
    <svg data-slot="logo-mark" aria-hidden focusable="false" viewBox="255 70 1025 355" className={cn('block h-10 w-auto shrink-0', className)}>
      <defs>
        <linearGradient id={steel} gradientUnits="userSpaceOnUse" x1="0" y1="78" x2="0" y2="378">
          <stop offset="0" stopColor="var(--logo-steel-light)" />
          <stop offset="0.35" stopColor="var(--logo-steel)" />
          <stop offset="0.6" stopColor="var(--logo-steel-light)" />
          <stop offset="1" stopColor="var(--logo-steel-dark)" />
        </linearGradient>
        <radialGradient id={ocean} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="var(--logo-ocean-light)" />
          <stop offset="0.55" stopColor="var(--logo-ocean)" />
          <stop offset="1" stopColor="var(--logo-ocean-dark)" />
        </radialGradient>
        <radialGradient id={shine} cx="0.32" cy="0.22" r="0.45">
          <stop offset="0" stopColor="var(--logo-shine)" stopOpacity="0.3" />
          <stop offset="1" stopColor="var(--logo-shine)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={globe}>
          <circle cx="723" cy="245" r="115" />
        </clipPath>
      </defs>
      <g stroke="var(--logo-ray)" strokeWidth="5" strokeLinecap="round">
        {RAYS.map(([x1, y1, x2, y2]) => <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />)}
      </g>
      <g fill={`url(#${steel})`} stroke="var(--logo-steel-dark)" strokeWidth="3" strokeLinejoin="round">
        {EYE.map(d => <path key={d} d={d} />)}
      </g>
      <path d="M300 205C420 128 580 88 767 88C955 88 1120 126 1236 205" fill="none" stroke="var(--logo-shine)" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="723" cy="245" r="115" fill={`url(#${ocean})`} />
      <g clipPath={`url(#${globe})`}>
        <g fill="var(--logo-land)" stroke="var(--logo-land)" strokeWidth="4" strokeLinejoin="round">
          {LAND.map(d => <path key={d} d={d} />)}
        </g>
        <path d={ANDES} fill="none" stroke="var(--logo-land-dry)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="723" cy="245" r="115" fill={`url(#${shine})`} />
    </svg>
  )
}
