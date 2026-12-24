import { Home } from '../components/Home';
import { homeMeta } from '../lib/seo';

export const meta = () => homeMeta('en');

export default function HomePage() {
  return <Home lang="en" />;
}
