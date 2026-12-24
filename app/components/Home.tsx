import { copy, type Lang } from '../data/copy';
import { photos } from '../generated/photos';
import { CallBar } from './CallBar';
import { ExhaustSystem } from './ExhaustSystem';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { Picture } from './Picture';
import { PriceFence } from './PriceFence';
import { Repairs } from './Repairs';
import { Reviews } from './Reviews';
import { Visit } from './Visit';

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <a className="skip" href="#main">{copy[lang].skip}</a>
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <ExhaustSystem lang={lang} />
        <Reviews lang={lang} />
        <PriceFence lang={lang} />
        <Repairs lang={lang} />
        <Visit lang={lang} />
        <Picture className="wide sign" photo={photos.sign} alt={copy[lang].visit.photoAlt} sizes="100vw" />
      </main>
      <Footer lang={lang} />
      <CallBar lang={lang} />
    </>
  );
}
