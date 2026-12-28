'use client';

import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import css from './home.module.css';

const BLUE = '#306CEC';
const PALE = '#cddcfb';
const NIGHT = '#0b1020';

interface Asset {
  name: string;
  /** Always drawn: the town without the asset working. */
  shell: ReactNode;
  /** Drawn on top while the asset is switched on. */
  lit: ReactNode;
}

// Each drawing is 200 wide and stands on the ground at y = 200.
const assets: Asset[] = [
  {
    name: 'Power',
    shell: (
      <>
        <path d='M34 200V124H140V200M28 124H146M48 200V148H74V200M88 148H126V176H88Z' />
        <path d='M44 116L62 86H132L114 116ZM67 116L85 86M91 116L109 86M53 101H123' />
        <path d='M172 200V112Q172 104 164 104H158' />
      </>
    ),
    lit: (
      <>
        <path d='M44 116L62 86H132L114 116Z' fill={BLUE} />
        <path d='M67 116L85 86M91 116L109 86M53 101H123' stroke={PALE} strokeWidth='1.5' />
        <path d='M48 200V148H74V200ZM88 148H126V176H88Z' fill={PALE} />
        <path d='M152 106H164L182 200H136Z' fill={PALE} opacity='0.16' />
        <circle cx='158' cy='106' r='5' fill='#fff' />
      </>
    ),
  },
  {
    name: 'Cold storage',
    shell: (
      <>
        <path d='M22 200V116H152V200M16 116H158M40 128V190M54 128V190M68 128V190M88 200V130H138V200' />
        <path d='M162 200V182H188V200M166 182V166H184V182M162 191H188' />
      </>
    ),
    lit: (
      <>
        <path d='M88 200V130H138V200Z' fill={BLUE} />
        <path d='M113 146V182M97.4 155L128.6 173M97.4 173L128.6 155M108 149L113 154L118 149M108 179L113 174L118 179' stroke='#fff' strokeWidth='2.5' />
        <path d='M162 200V182H188V200ZM166 182V166H184V182Z' fill={PALE} />
        <path d='M162 191H188' stroke={NIGHT} strokeWidth='1.5' />
      </>
    ),
  },
  {
    name: 'Water',
    shell: (
      <>
        <path d='M36 82H96V128H36ZM32 82Q66 62 100 82M44 128L36 200M88 128L96 200M41 156H91M38 182H94M44 128L91 156M88 128L41 156' />
        <path d='M116 200V192M138 200V192M160 200V192M182 200V192' />
      </>
    ),
    lit: (
      <>
        <path d='M38 96Q52 90 66 96T94 96V126H38Z' fill={BLUE} />
        {[116, 138, 160, 182].map((x) => (
          <g key={x} fill={PALE}>
            <path d={`M${x} 200V164`} stroke={PALE} />
            <path d={`M${x} 186Q${x - 11} 184 ${x - 10} 172Q${x} 174 ${x} 186ZM${x} 178Q${x + 11} 176 ${x + 10} 164Q${x} 166 ${x} 178Z`} />
          </g>
        ))}
      </>
    ),
  },
  {
    name: 'Workspaces',
    shell: (
      <path d='M28 200V76H172V200M22 76H178M28 138H172M42 90H94V126H42ZM106 90H158V126H106ZM42 152H114V188H42ZM130 200V152H158V200' />
    ),
    lit: (
      <>
        <path d='M42 90H94V126H42ZM106 90H158V126H106ZM42 152H114V188H42Z' fill={PALE} />
        <path d='M130 200V152H158V200Z' fill={BLUE} />
        <g fill={NIGHT}>
          <circle cx='60' cy='104' r='5' /><path d='M51 126Q51 111 60 111T69 126Z' />
          <path d='M74 126V114H88V126Z' />
          <circle cx='132' cy='102' r='5' /><path d='M123 126Q123 109 132 109T141 126Z' />
          <circle cx='62' cy='166' r='5' /><path d='M53 188Q53 173 62 173T71 188Z' />
          <circle cx='94' cy='166' r='5' /><path d='M85 188Q85 173 94 173T103 188Z' />
        </g>
      </>
    ),
  },
  {
    name: 'Digital tools',
    shell: (
      <>
        <path d='M24 200V130M116 200V130M18 130L28 108H112L122 130ZM24 166H116M42 130L48 108M64 130L66 108M88 130L86 108M106 130L98 108' />
        <path d='M144 200L156 92L168 200M147 172H165M150 144H162M153 118H159' />
      </>
    ),
    lit: (
      <>
        <path d='M18 130L28 108H48L42 130ZM64 130L66 108H86L88 130ZM106 130L98 108H112L122 130Z' fill={BLUE} />
        <path d='M24 166H116V200H24Z' fill={PALE} />
        <rect x='58' y='138' width='18' height='28' rx='3' fill='#fff' />
        <path d='M62 152L66 156L72 148' stroke={BLUE} strokeWidth='2.5' />
        <circle cx='156' cy='88' r='4.5' fill='#fff' />
        <path d='M146 78Q140 88 146 98M166 78Q172 88 166 98M138 71Q128 88 138 105M174 71Q184 88 174 105' stroke={PALE} />
      </>
    ),
  },
  {
    name: 'Capital',
    shell: (
      <path d='M30 200V122L100 82L170 122V200M30 122H170M50 200V140H76V200M124 200V140H150V200M88 200V152H112V200' strokeDasharray='6 6' />
    ),
    lit: (
      <>
        <path d='M30 200V122H170V200Z' fill={NIGHT} />
        <path d='M24 122L100 80L176 122Z' fill={BLUE} />
        <path d='M50 200V140H76V200ZM124 200V140H150V200Z' fill={PALE} />
        <path d='M30 200V122M170 200V122M88 200V152H112V200' stroke={PALE} />
        <circle cx='100' cy='106' r='8' fill='#fff' />
      </>
    ),
  },
];

/** A town whose infrastructure the visitor can switch off and on. */
export default function Town() {
  const [on, setOn] = useState(() => assets.map(() => true));
  const off = assets.filter((_, i) => !on[i]).length;

  return (
    <div>
      <ul className='grid grid-cols-3 gap-y-8 lg:grid-cols-6'>
        {assets.map((a, i) => (
          <li key={a.name}>
            <button
              type='button'
              aria-pressed={on[i]}
              onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
              className={css.asset}
              style={{ '--i': i } as CSSProperties}
            >
              <svg viewBox='0 56 200 200' aria-hidden='true' fill='none' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='block w-full overflow-visible'>
                {/* Ground, and the layer beneath it that joins every asset */}
                <g className='pointer-events-none'>
                  <path d='M0 200H3000' stroke='#4a5f8f' />
                  <path d='M0 240H3000' stroke={BLUE} strokeWidth='3' />
                  {/* The first drawing in a row also runs the lines out to the left edge */}
                  {i % 3 === 0 && (
                    <g className={i > 0 ? 'lg:hidden' : undefined}>
                      <path d='M-3000 200H0' stroke='#4a5f8f' />
                      <path d='M-3000 240H0' stroke={BLUE} strokeWidth='3' />
                    </g>
                  )}
                </g>
                <g stroke='#4a5f8f'>{a.shell}<path d='M100 200V232' /></g>
                <g className={css.lit}>{a.lit}<path d='M100 202V240' stroke={BLUE} strokeWidth='3' /></g>
                <circle cx='100' cy='240' r='9' fill={NIGHT} stroke={BLUE} strokeWidth='3' />
                <circle cx='100' cy='240' r='4.5' fill='#fff' className={css.lit} />
              </svg>
              <span className={css.assetName}>{a.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live='polite' className='mt-5 min-h-6 text-center text-white/75'>
        {off > 0 && off < assets.length && 'Switch it back on to bring the town to life.'}
        {off === assets.length && 'This is the gap we fill.'}
      </p>
    </div>
  );
}
