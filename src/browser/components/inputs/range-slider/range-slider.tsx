import { Component, Event, EventEmitter, h, Prop } from '@stencil/core';

type Bound = 'lower' | 'upper';

/** Numeric endpoints emitted together so an application never receives a crossed interval. */
export interface QRangeValue {
  lower: number;
  upper: number;
}

/**
 * Two independently labelled, keyboard accessible handles on one numeric axis.
 * @part lower - Lower range input.
 * @part upper - Upper range input.
 * @part selection - The selected interval.
 */
@Component({ tag: 'q-range-slider', styleUrl: 'range-slider.css', shadow: true })
export class QRangeSlider {
  @Prop() label: string = 'Range';
  @Prop({ mutable: true }) lower?: number;
  @Prop({ mutable: true }) upper?: number;

  @Prop({ reflect: true }) disabled: boolean = false;

  @Prop() min: number = 0;
  @Prop() max: number = 100;
  @Prop() step: number = 1;

  @Prop() lowerLabel: string = 'Minimum';
  @Prop() upperLabel: string = 'Maximum';

  @Event() qInput!: EventEmitter<QRangeValue>;
  @Event() qChange!: EventEmitter<QRangeValue>;

  private get start() {
    return Number.isFinite(this.min) ? this.min : 0;
  }

  private get increment() {
    return Number.isFinite(this.step) && this.step > 0 ? this.step : 1;
  }

  private get end() {
    const max = Math.max(this.start, Number.isFinite(this.max) ? this.max : 100);
    const count = Math.floor((max - this.start) / this.increment + 1e-10);
    return Number((this.start + count * this.increment).toPrecision(13));
  }

  private snap(value: number | undefined, fallback: number) {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    const steps = Math.round((value - this.start) / this.increment);
    const aligned = Number((this.start + steps * this.increment).toPrecision(13));
    return Math.max(this.start, Math.min(this.end, aligned));
  }

  private get interval(): QRangeValue {
    const lower = this.snap(this.lower, this.start);
    return { lower, upper: Math.max(lower, this.snap(this.upper, this.end)) };
  }

  private position(value: number) {
    return this.end > this.start ? (value - this.start) / (this.end - this.start) : 0;
  }

  private update(event: Event, bound: Bound, committed: boolean) {
    if (this.disabled || this.end === this.start) return;

    const input = event.target as HTMLInputElement;
    const range = this.interval;
    const value = this.snap(input.valueAsNumber, range[bound]);
    const next = bound === 'lower' ? Math.min(value, range.upper) : Math.max(value, range.lower);

    input.value = String(next);
    this[bound] = next;
    if (committed) this.qChange.emit(this.interval);
    else this.qInput.emit(this.interval);
  }

  private renderHandle(bound: Bound, range: QRangeValue) {
    const lower = bound === 'lower';
    return (
      <input
        type="range"
        part={bound}
        class={bound}
        min={this.start}
        max={this.end}
        step={this.increment}
        value={range[bound]}
        disabled={this.disabled || this.end === this.start}
        aria-label={lower ? this.lowerLabel : this.upperLabel}
        aria-valuemin={String(lower ? this.start : range.lower)}
        aria-valuemax={String(lower ? range.upper : this.end)}
        onInput={event => this.update(event, bound, false)}
        onChange={event => this.update(event, bound, true)}
      />
    );
  }

  render() {
    const range = this.interval;
    const start = this.position(range.lower);
    const end = this.position(range.upper);
    const midpoint = (start + end) / 2;

    return (
      <div role="group" aria-label={this.label}>
        <div class="caption">
          <span>{this.label}</span>
          <span aria-hidden="true">{range.lower} – {range.upper}</span>
        </div>

        <div class="handles" style={{ '--mid': String(midpoint) }}>
          <div class="track">
            <div
              part="selection"
              style={{ insetInlineStart: start * 100 + '%', insetInlineEnd: (1 - end) * 100 + '%' }}
            />
          </div>
          {this.renderHandle('lower', range)}
          {this.renderHandle('upper', range)}
        </div>
      </div>
    );
  }
}
