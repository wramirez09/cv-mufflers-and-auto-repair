import { previewNotice, type Lang } from '../data/copy';

export function PreviewBar({ lang }: { lang: Lang }) {
  return <p className="preview-bar">{previewNotice[lang]}</p>;
}
