import { useId } from 'react'
import { cn } from '@/lib/utils'

// Trazos del logo, en las coordenadas del arte original (globo con centro 723,245 y radio 115)
const LID_TOP = 'M265 217C390 125 570 78 767 78C965 78 1150 122 1270 213L1210 217C1100 148 940 108 767 108C590 108 440 148 322 218Z'
const LID_LEFT = 'M265 217C358 302 520 373 694 379C562 351 424 291 322 218Z'
const LID_RIGHT = 'M1270 213C1152 310 962 373 753 364C922 345 1090 290 1210 217Z'
const NORTH_AMERICA = 'M645 190L649 176L643 170L652 160L668 157L672 147L686 143L697 148L709 141L714 150L726 146L731 154L741 150L752 157L749 165L759 170L766 178L755 180L752 174L743 177L746 187L755 185L750 194L741 193L735 200L729 203L724 211L729 217L728 224L723 215L717 211L708 213L702 208L694 209L691 217L697 223L706 226L712 231L722 232L727 238L719 239L712 236L705 232L698 232L688 226L683 218L676 213L673 205L664 201L660 192L653 188Z'
const GREENLAND = 'M748 134L762 130L779 133L789 140L780 143L778 150L769 154L764 147L755 144Z'
const SOUTH_AMERICA = 'M716 240L722 233L731 229L737 232L745 226L752 230L762 231L768 237L777 238L783 245L795 249L802 256L797 263L790 266L789 275L781 280L779 290L773 297L765 299L763 307L756 311L755 319L747 321L748 329L741 333L740 342L734 346L736 353L730 355L724 348L726 338L723 329L726 318L722 309L724 298L723 289L715 283L710 275L702 268L700 260L705 253L706 247Z'
const AFRICA = 'M842 178L826 181L817 188L816 197L809 205L812 214L818 223L828 227L831 236L842 238L848 222Z'
const ISLANDS = 'M722 206l10 3l8 5l-9-2zM742 214l9 2l-7 3zM754 220l5 2l-4 2z'
const ANDES = 'M709 248L707 260L713 272L725 284L728 296L726 310L730 320L727 332L729 346'
const ROCKIES = 'M656 168L664 184L670 198L680 209L690 222'
// Destellos finos alrededor del globo
const RAYS: [number, number, number, number][] = [
  [596, 245, 500, 245], [601, 218, 560, 207], [603, 272, 548, 287], [622, 184, 592, 164], [624, 308, 590, 332],
  [850, 245, 946, 245], [845, 218, 886, 207], [843, 272, 898, 287], [824, 184, 854, 164], [822, 308, 856, 332],
  [723, 370, 723, 420], [690, 364, 677, 392], [756, 364, 769, 392],
]

interface LogoMarkProps {
  /** Tamaño: fija el alto o el ancho; la otra medida sigue la proporción */
  className?: string
}

/** Ojo con globo terráqueo. Es decorativo: el nombre accesible lo da el texto que lo acompaña. */
export function LogoMark({ className }: LogoMarkProps) {
  const id = useId()
  const [steel, lower, ocean, land, shade, shine, globe] = ['steel', 'lower', 'ocean', 'land', 'shade', 'shine', 'globe'].map((name) => `${id}-${name}`)
  return (
    <svg data-slot="logo-mark" aria-hidden focusable="false" viewBox="255 70 1025 355" className={cn('block h-10 w-auto shrink-0', className)}>
      <defs>
        <linearGradient id={steel} gradientUnits="userSpaceOnUse" x1="265" y1="0" x2="1270" y2="0">
          <stop offset="0" stopColor="var(--logo-steel-dark)" />
          <stop offset="0.28" stopColor="var(--logo-steel)" />
          <stop offset="0.5" stopColor="var(--logo-steel-light)" />
          <stop offset="0.72" stopColor="var(--logo-steel)" />
          <stop offset="1" stopColor="var(--logo-steel-dark)" />
        </linearGradient>
        <linearGradient id={lower} gradientUnits="userSpaceOnUse" x1="0" y1="215" x2="0" y2="380">
          <stop offset="0" stopColor="var(--logo-steel-light)" />
          <stop offset="0.45" stopColor="var(--logo-steel)" />
          <stop offset="1" stopColor="var(--logo-steel-dark)" />
        </linearGradient>
        <radialGradient id={ocean} cx="0.38" cy="0.34" r="0.72">
          <stop offset="0" stopColor="var(--logo-ocean-light)" />
          <stop offset="0.55" stopColor="var(--logo-ocean)" />
          <stop offset="1" stopColor="var(--logo-ocean-dark)" />
        </radialGradient>
        <linearGradient id={land} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--logo-land-dry)" />
          <stop offset="0.45" stopColor="var(--logo-land)" />
          <stop offset="1" stopColor="var(--logo-land-deep)" />
        </linearGradient>
        <radialGradient id={shade} cx="0.38" cy="0.34" r="0.7">
          <stop offset="0.6" stopColor="var(--logo-ocean-dark)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--logo-navy)" stopOpacity="0.75" />
        </radialGradient>
        <radialGradient id={shine} cx="0.3" cy="0.22" r="0.4">
          <stop offset="0" stopColor="var(--logo-shine)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--logo-shine)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={globe}>
          <circle cx="723" cy="245" r="115" />
        </clipPath>
      </defs>
      <g stroke="var(--logo-ray)" strokeWidth="3" strokeLinecap="round">
        {RAYS.map(([x1, y1, x2, y2]) => <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />)}
      </g>
      <g stroke="var(--logo-steel-dark)" strokeWidth="3" strokeLinejoin="round">
        <path d={LID_TOP} fill={`url(#${steel})`} />
        <path d={LID_LEFT} fill={`url(#${lower})`} />
        <path d={LID_RIGHT} fill={`url(#${lower})`} />
      </g>
      <g fill="none" stroke="var(--logo-shine)" strokeLinecap="round">
        <path d="M292 208C420 129 585 87 767 87C950 87 1118 128 1244 206" strokeOpacity="0.8" strokeWidth="5" />
        <path d="M330 222C430 291 540 340 650 368M1204 222C1095 289 960 338 820 357" strokeOpacity="0.55" strokeWidth="3" />
      </g>
      <circle cx="723" cy="245" r="115" fill={`url(#${ocean})`} />
      <g clipPath={`url(#${globe})`}>
        {/* Aguas poco profundas alrededor de los continentes */}
        <g fill="none" stroke="var(--logo-ocean-light)" strokeOpacity="0.6" strokeWidth="9" strokeLinejoin="round">
          {[NORTH_AMERICA, SOUTH_AMERICA, AFRICA].map((d) => <path key={d} d={d} />)}
        </g>
        <g fill={`url(#${land})`} strokeLinejoin="round">
          {[NORTH_AMERICA, SOUTH_AMERICA, AFRICA, ISLANDS].map((d) => <path key={d} d={d} />)}
        </g>
        <path d={GREENLAND} fill="var(--logo-ice)" />
        <g fill="none" stroke="var(--logo-land-dry)" strokeLinecap="round" strokeLinejoin="round">
          <path d={ANDES} strokeWidth="5" />
          <path d={ROCKIES} strokeWidth="6" strokeOpacity="0.8" />
        </g>
        <path d="M612 282C650 270 668 300 700 296M752 182C775 170 800 186 830 160M770 330C792 318 806 326 826 306M630 148C652 138 668 134 690 132" fill="none" stroke="var(--logo-shine)" strokeOpacity="0.28" strokeWidth="6" strokeLinecap="round" />
      </g>
      <circle cx="723" cy="245" r="115" fill={`url(#${shade})`} />
      <circle cx="723" cy="245" r="115" fill={`url(#${shine})`} />
      <circle cx="723" cy="245" r="115" fill="none" stroke="var(--logo-ocean-light)" strokeOpacity="0.7" strokeWidth="2.5" />
    </svg>
  )
}
