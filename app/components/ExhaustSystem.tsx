import type { AnimationEvent } from 'react';
import { copy, type Lang } from '../data/copy';
import { photos } from '../generated/photos';
import { usePlayOnce } from '../hooks/usePlayOnce';
import { ExhaustPart, type Part } from './ExhaustPart';
import { CallLink } from './links';
import { Picture } from './Picture';

const parts: Part[] = ['flex', 'converter', 'pipes', 'muffler'];

function NoisyPart({ part, lang }: { part: Part; lang: Lang }) {
  const t = copy[lang].system.parts[part];
  const drawing = usePlayOnce<HTMLDivElement>('noise', { threshold: 0.6, mark: 'li' });

  // Clears the mark when the part goes quiet, so that hovering can play the noise again.
  const onAnimationEnd = ({ target, currentTarget }: AnimationEvent<HTMLLIElement>) => {
    if (target instanceof Element && target.matches('.body')) currentTarget.removeAttribute('data-noise');
  };

  return (
    <li onAnimationEnd={onAnimationEnd}>
      <div className="drawing" ref={drawing}><ExhaustPart part={part} /></div>
      <div className="note">
        <p className="part">{t.part}</p>
        <h3>{t.symptom}</h3>
        <p>{t.cause}</p>
      </div>
    </li>
  );
}

export function ExhaustSystem({ lang }: { lang: Lang }) {
  const t = copy[lang].system;
  return (
    <section className="system" id="exhaust" aria-labelledby="system-title">
      <h2 className="system-title" id="system-title">{t.heading}</h2>
      <ol className="line">
        {parts.map((part) => (
          <NoisyPart key={part} part={part} lang={lang} />
        ))}
      </ol>
      <div className="system-foot">
        <figure className="work">
          <div className="shot">
            {/* Drawn wider than its frame, because it is cropped and drifts on scroll. */}
            <Picture photo={photos.flexPipe} alt={t.photoAlt} sizes="(min-width: 960px) 51vw, 166vw" />
            <span className="shop-name">CV Mufflers &amp; Auto Repair</span>
          </div>
          <figcaption>{t.photoCaption}</figcaption>
        </figure>
        <div className="warning">
          <h3>{t.warningTitle}</h3>
          <p>{t.warning}</p>
        </div>
        <div className="unsure">
          <div>
            <h3>{t.unsureTitle}</h3>
            <p>{t.unsure}</p>
            <CallLink lang={lang} place="exhaust" className="big-call" />
          </div>
          {/* Phones show this button on the photo. Wide screens show the big button above instead, and the shop's name on the photo. */}
          <CallLink lang={lang} place="exhaust" className="button button-white" />
        </div>
      </div>
    </section>
  );
}
