import { InteractiveText } from './InteractiveText';

export function InteractiveHeadline() {
  return (
    <h1 className="hero-headline" aria-label="Building ideas into useful products.">
      <span className="hero-headline-line">
        <InteractiveText text="Building ideas into" offset={0} />
      </span>
      <span className="hero-headline-line hero-headline-accent">
        <InteractiveText text="useful products." offset={20} />
      </span>
    </h1>
  );
}
