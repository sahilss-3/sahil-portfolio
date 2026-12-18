import { InteractiveText } from './InteractiveText';

export function SectionHeader({ eyebrow, title, accent, subtitle, rightSlot, titleId }) {
  const fullLabel = accent ? `${title} ${accent}` : title;

  return (
    <div className="section-header">
      <div className="section-header-main">
        <span className="eyebrow">
          <span className="eyebrow-rule" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 id={titleId} className="section-title" aria-label={fullLabel}>
          <InteractiveText text={title} offset={0} />
          {accent ? (
            <>
              {' '}
              <em className="section-title-accent">
                <InteractiveText text={accent} offset={title.length + 1} />
              </em>
            </>
          ) : null}
        </h2>
      </div>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      {rightSlot || null}
    </div>
  );
}
