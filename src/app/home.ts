import { WinterImage } from './winter-image';
import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [WinterImage, NgOptimizedImage, RouterLink],
  templateUrl: './home.html',
  styles: `
    .seasonal-guide {
      margin-block-end: 2rem;
      padding: .75rem 1rem;
      border-inline-start: 3px solid var(--accent-text);
      background: var(--surface);
    }
    .seasonal-guide a { color: var(--accent-text); font-weight: 700; text-underline-offset: .2em; overflow-wrap: anywhere; }
    .seasonal-guide p { margin: .3rem 0 0; color: var(--muted); }
  `,
})
export class Home {}
