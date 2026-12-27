import type { Screenshot } from '../types/project';

type Props = { shot: Screenshot; sizes: string; eager?: boolean };

export function ScreenshotImage({ shot, sizes, eager = false }: Props) {
  return (
    <img
      src={shot.src}
      srcSet={`${shot.srcSmall} 800w, ${shot.src} ${shot.width}w`}
      sizes={sizes}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}

export function ScreenshotFigure(props: Props) {
  return (
    <figure className="screenshot">
      <ScreenshotImage {...props} />
      <figcaption>{props.shot.caption}</figcaption>
    </figure>
  );
}
