import { Component, h, Prop } from '@stencil/core';

/**
 * Decorative loading placeholder. Announce loading once on the owning region.
 * @part block - An individual placeholder.
 */
@Component({ tag: 'q-skeleton', styleUrl: 'skeleton.css', shadow: true })
export class QSkeleton {
  @Prop({ reflect: true }) shape: 'line' | 'block' | 'circle' = 'line';
  @Prop() width?: string;
  @Prop() height?: string;

  /** Number of text lines, bounded to avoid unbounded placeholder lists. */
  @Prop() rows: number = 1;

  render() {
    const lines = this.shape === 'line' && Number.isFinite(this.rows) ? Math.max(1, Math.min(20, Math.floor(this.rows))) : 1;
    return (
      <div aria-hidden="true" style={{ width: this.width }}>
        {Array.from({ length: lines }, (_, index) => (
          <span key={index} part="block" style={{ height: this.height }} />
        ))}
      </div>
    );
  }
}
