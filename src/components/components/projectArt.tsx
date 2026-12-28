import type { CSSProperties, ReactNode } from 'react';
import css from './home.module.css';

const NIGHT = '#0b1020';
const BLUE = '#306cec';
const crops = [322, 362, 402, 442, 482, 522];

/** Sky, ground and soil, shared so the two plots read as neighbours. */
function Plot({ children }: { children: ReactNode }) {
  return (
    <svg viewBox='0 0 560 250' aria-hidden='true' fill='none' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className='block w-full'>
      <path d='M0 0H560V250H0Z' fill='#e8effd' />
      <path d='M0 158C90 118 170 122 270 148S460 122 560 146V190H0Z' fill='#d6e2fb' />
      <path d='M0 190H560V250H0Z' fill='#bfd2f8' />
      {children}
      <path d='M0 190H560' stroke={NIGHT} />
    </svg>
  );
}

/** Sun to panels to tank to crops: the irrigation project at work. */
export function FarmArt() {
  return (
    <Plot>
      <circle cx='92' cy='50' r='22' fill='#fff' />
      {/* Panels */}
      <path d='M62 152V190M136 152V190' stroke={NIGHT} />
      <path d='M34 160L62 104H168L140 160Z' fill={BLUE} stroke={NIGHT} />
      <path d='M69 160L97 104M105 160L133 104M48 132H154' stroke='#fff' strokeWidth='1.8' />
      {/* Tank */}
      <path d='M210 190L218 122M270 190L262 122M213 166H267M215 146L267 166M265 146L213 166' stroke={NIGHT} />
      <path d='M206 66H274V122H206Z' fill='#fff' />
      <path d='M206 86C218 80 228 92 240 86S262 80 274 86V122H206Z' fill={BLUE} />
      <path d='M206 66H274V122H206ZM200 66L240 48L280 66Z' stroke={NIGHT} />
      {/* Pipe, with water moving through it */}
      <path d='M240 122V220H522' stroke={NIGHT} strokeWidth='9' />
      <path d={crops.map((x) => `M${x} 220V192`).join('')} stroke={NIGHT} strokeWidth='6' />
      <path d='M240 122V220H522' stroke='#fff' strokeWidth='4' strokeDasharray='10 14' className={css.flow} />
      {crops.map((x, i) => (
        <g key={x} className={css.crop} style={{ '--i': i } as CSSProperties}>
          <path d={`M${x} 190V132`} stroke={NIGHT} />
          <path d={`M${x} 176C${x - 20} 176 ${x - 20} 158 ${x - 18} 154C${x - 6} 156 ${x} 164 ${x} 176ZM${x} 164C${x + 20} 164 ${x + 20} 146 ${x + 18} 142C${x + 6} 144 ${x} 152 ${x} 164Z`} fill={BLUE} />
          <path d={`M${x} 142C${x - 9} 132 ${x - 6} 118 ${x} 112C${x + 6} 118 ${x + 9} 132 ${x} 142Z`} fill='#fff' stroke={NIGHT} />
        </g>
      ))}
    </Plot>
  );
}

/** The plot next door: pegged out, connected, and waiting. */
export function EmptyPlotArt() {
  return (
    <Plot>
      <circle cx='468' cy='50' r='22' fill='#fff' />
      <g stroke={BLUE} strokeDasharray='7 8' className={css.plan}>
        <path d='M60 190L68 122M120 190L112 122M56 66H124V122H56ZM50 66L90 48L130 66Z' />
        <path d='M176 190V104H372V190M166 104L274 58L382 104Z' />
        <path d='M200 190V136H244V190M272 130H346V162H272Z' />
        <path d='M424 160L448 112H534L510 160ZM446 160V190M508 160V190' />
      </g>
      {/* The supply already reaches the edge of the plot */}
      <path d='M0 220H274V204' stroke={NIGHT} strokeWidth='9' />
      <path d='M0 220H274V204' stroke='#fff' strokeWidth='4' strokeDasharray='10 14' className={css.flow} />
      <circle cx='274' cy='190' r='17' fill={BLUE} stroke='#fff' strokeWidth='4' />
      <path d='M274 182V198M266 190H282' stroke='#fff' strokeWidth='3.5' />
    </Plot>
  );
}
