import { Home } from '../components/Home';
import { homeMeta } from '../lib/seo';

export const meta = () => homeMeta('es');

export default function HomePage() {
  return <Home lang="es" />;
}
