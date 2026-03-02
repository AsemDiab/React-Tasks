import type { TitleProp } from '../global/types';

export default function Title({ title }: TitleProp) {
  return <h1 id="padTitle">{title}</h1>;
}
