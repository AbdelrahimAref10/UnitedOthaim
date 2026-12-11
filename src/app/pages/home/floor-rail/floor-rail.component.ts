import { AfterViewInit, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../core/i18n/i18n.pipes';
import { FLOORS } from '../floors';

/** Elevator-style floor indicator: shows which section ("floor") is in view and jumps between them. */
@Component({
  selector: 'app-floor-rail',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './floor-rail.component.html',
  styleUrl: './floor-rail.component.css',
})
export class FloorRailComponent implements AfterViewInit {
  protected floors = FLOORS;
  protected current = signal(0);
  protected direction = signal<'up' | 'down'>('up');
  private destroyRef = inject(DestroyRef);

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = FLOORS.findIndex(f => f.id === entry.target.id);
          if (index === -1 || index === this.current()) continue;
          this.direction.set(index > this.current() ? 'up' : 'down');
          this.current.set(index);
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    // Sections render in the same tick as this component, so wait one frame for them.
    requestAnimationFrame(() =>
      FLOORS.forEach(f => {
        const el = document.getElementById(f.id);
        if (el) observer.observe(el);
      }),
    );
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
