import { Fragment, type CSSProperties } from 'react';

/** Text whose words brighten one after another as it is scrolled through. For one important passage on a page. */
export default function ScrollText({ children }: { children: string }) {
  const words = children.split(' ');
  return (
    <span data-say className='say block'>
      {words.map((word, i) => (
        <Fragment key={i}><span style={{ '--at': (i / words.length).toFixed(3) } as CSSProperties}>{word}</span>{' '}</Fragment>
      ))}
    </span>
  );
}
