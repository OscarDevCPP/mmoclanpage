import { TestBed } from '@angular/core/testing';
import { CinematicPlayer } from './cinematic-player';

describe('CinematicPlayer', () => {
  afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

  async function setup(text = 'A👩‍👩‍👧‍👦e\u0301!', reduced = false) {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: reduced }));
    const fixture = TestBed.createComponent(CinematicPlayer);
    fixture.componentRef.setInput('speaker', 'Test');
    fixture.componentRef.setInput('text', text);
    fixture.componentRef.setInput('index', 0);
    fixture.componentRef.setInput('total', 2);
    fixture.componentRef.setInput('interval', 40);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  afterEach(() => vi.unstubAllGlobals());

  it('places one portrait on its assigned side, two around art, and three before dialogue', async () => {
    const fixture = await setup('Texto', true);
    const page = fixture.nativeElement as HTMLElement;
    const row = () => Array.from(page.querySelector('.scene-row')!.children);
    const stage = page.querySelector('.scene-stage')!;
    expect(stage.firstElementChild?.className).toBe('cinema-skip');
    expect(stage.querySelector('.scene-header')).toBeNull();
    expect(row().map(el => el.className)).toEqual(['portrait-layer', 'art-frame']);
    expect(page.querySelector('.portrait-layer img')?.getAttribute('src')).toBe('admins/Test.png');
    fixture.componentRef.setInput('portraitAsset', 'alternate'); fixture.detectChanges();
    expect(page.querySelector('.portrait-layer img')?.getAttribute('src')).toBe('admins/alternate.png');
    expect(page.querySelector('.speaker-space strong:last-child')?.textContent).toBe('Test');
    fixture.componentRef.setInput('portraitRight', true); fixture.detectChanges();
    expect(row().map(el => el.className)).toEqual(['art-frame', 'portrait-layer portrait-right']);
    expect(page.querySelector('.portrait-layer img')?.getAttribute('src')).toBe('admins/alternate.png');
    fixture.componentRef.setInput('members', ['Uno']); fixture.detectChanges();
    expect(page.querySelector('.portrait-layer img')?.getAttribute('src')).toBe('admins/Uno.png');
    fixture.componentRef.setInput('members', ['Uno', 'Dos']); fixture.detectChanges();
    expect(row().map(el => el.className)).toEqual(['portrait-layer', 'art-frame', 'portrait-layer portrait-right']);
    expect(Array.from(page.querySelectorAll('.portrait-layer img'), img => img.getAttribute('src'))).toEqual(['admins/Uno.png', 'admins/Dos.png']);
    fixture.componentRef.setInput('members', ['Uno', 'Dos', 'Tres']); fixture.detectChanges();
    expect(row().map(el => el.className)).toEqual(['art-frame']);
    const group = page.querySelector('.group-portraits')!;
    expect(group.previousElementSibling?.className).toBe('scene-row');
    expect(group.nextElementSibling?.className).toBe('dialogue-frame');
    expect(Array.from(group.querySelectorAll('img'), img => img.getAttribute('src'))).toEqual(['admins/Uno.png', 'admins/Dos.png', 'admins/Tres.png']);
    fixture.destroy();
  });

  it('reveals whole graphemes at the configured interval and exposes full accessible text', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup();
    const player = fixture.componentInstance;
    const page = fixture.nativeElement as HTMLElement;
    expect(player.visible()).toBe('');
    expect(page.querySelector('.sr-only')?.textContent).toBe('A👩‍👩‍👧‍👦e\u0301!');
    expect(page.querySelector('[aria-hidden="true"]')?.textContent).toBe('');
    expect(page.querySelector('.controls:not(.sizer)')).toBeNull();
    vi.advanceTimersByTime(39); expect(player.visible()).toBe('');
    vi.advanceTimersByTime(1); expect(player.visible()).toBe('A');
    vi.advanceTimersByTime(40); expect(player.visible()).toBe('A👩‍👩‍👧‍👦');
    vi.advanceTimersByTime(40); expect(player.visible()).toBe('A👩‍👩‍👧‍👦e\u0301');
    vi.advanceTimersByTime(40); fixture.detectChanges();
    expect(player.complete()).toBe(true);
    expect(page.querySelector('.controls:not(.sizer)')?.textContent).toContain('Continuar');
    expect(vi.getTimerCount()).toBe(0);
    fixture.destroy();
  });

  it('reveals on dialogue click without advancing, then resets and cancels the old scene', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup('Anterior');
    const player = fixture.componentInstance;
    const page = fixture.nativeElement as HTMLElement;
    const next = vi.fn(); player.next.subscribe(next);
    vi.advanceTimersByTime(40);
    (page.querySelector('.dialogue') as HTMLElement).click(); fixture.detectChanges();
    expect(player.visible()).toBe('Anterior'); expect(next).not.toHaveBeenCalled();
    expect(page.querySelector('.controls:not(.sizer)')?.textContent).toContain('Continuar');
    (page.querySelector('.controls:not(.sizer) button') as HTMLButtonElement).click();
    expect(next).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput('text', 'Nuevo'); fixture.componentRef.setInput('index', 1);
    fixture.detectChanges();
    expect(player.visible()).toBe(''); expect(page.querySelector('.controls:not(.sizer)')).toBeNull();
    vi.advanceTimersByTime(40); expect(player.visible()).toBe('N');
    vi.advanceTimersByTime(160); fixture.detectChanges();
    expect(player.visible()).toBe('Nuevo');
    expect(page.querySelector('.back')?.textContent).toContain('Atrás');
    expect(page.querySelector('.dialogue .controls .back')).not.toBeNull();
    expect(page.querySelector('.pulse')?.textContent).toContain('Finalizar');
    expect(page.querySelector('.controls:not(.sizer)')?.textContent).toContain('Finalizar');
    fixture.destroy();
  });

  it('completes only the current dialogue on Enter and Space without navigating', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup('Primero');
    const page = fixture.nativeElement as HTMLElement;
    const player = fixture.componentInstance;
    const next = vi.fn(); player.next.subscribe(next);
    const dialogue = page.querySelector('.dialogue') as HTMLElement;
    expect(dialogue.getAttribute('tabindex')).toBe('0');
    expect(page.querySelector('.reveal')).toBeNull();
    dialogue.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(player.complete()).toBe(true); expect(next).not.toHaveBeenCalled();
    fixture.componentRef.setInput('text', 'Segundo'); fixture.componentRef.setInput('index', 1);
    fixture.detectChanges();
    dialogue.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(player.complete()).toBe(true); expect(next).not.toHaveBeenCalled();
    const button = page.querySelector('.controls:not(.sizer) button') as HTMLButtonElement;
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(next).not.toHaveBeenCalled();
    fixture.destroy();
  });

  it('handles Enter and Escape without hijacking controls or editable fields', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup('Texto');
    const player = fixture.componentInstance;
    const next = vi.fn(); const exit = vi.fn();
    player.next.subscribe(next); player.exit.subscribe(exit);
    const page = fixture.nativeElement as HTMLElement;
    const key = (target: EventTarget, key: string, options: KeyboardEventInit = {}) => target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options }));
    key(window, 'Enter'); expect(player.complete()).toBe(true); expect(next).not.toHaveBeenCalled();
    key(window, 'Enter'); expect(next).toHaveBeenCalledTimes(1);
    key(window, 'Enter', { repeat: true }); key(window, 'Enter', { ctrlKey: true });
    const button = page.querySelector('.cinema-skip')!; key(button, 'Enter'); expect(next).toHaveBeenCalledTimes(1);
    const input = document.createElement('input'); page.appendChild(input); key(input, 'Escape'); expect(exit).not.toHaveBeenCalled();
    key(window, 'Escape'); key(window, 'Escape'); expect(exit).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput('index', 1); fixture.detectChanges();
    key(window, 'Enter'); expect(player.complete()).toBe(true); expect(next).toHaveBeenCalledTimes(1);
    fixture.detectChanges();
    expect(page.querySelector('.advance .pulse')?.textContent).toContain('Finalizar');
    key(window, 'Enter'); expect(next).toHaveBeenCalledTimes(2);
    fixture.destroy(); key(window, 'Escape'); expect(exit).toHaveBeenCalledTimes(1);
  });

  it('cancels pending work on scene replacement and destruction', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup('Largo');
    const clear = vi.spyOn(globalThis, 'clearInterval');
    vi.advanceTimersByTime(40);
    fixture.componentRef.setInput('text', 'XY'); fixture.componentRef.setInput('index', 1);
    fixture.detectChanges();
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(40); expect(fixture.componentInstance.visible()).toBe('X');
    clear.mockClear(); fixture.destroy(); expect(clear).toHaveBeenCalled();
    vi.advanceTimersByTime(1000); expect(fixture.componentInstance.visible()).toBe('X');
  });

  it('reserves exact sequence text, speaker and controls without exposing or focusing them', async () => {
    const fixture = await setup('Corto', true);
    fixture.componentRef.setInput('scenes', [{ speaker: 'Nombre largo', text: 'Diálogo completo más largo' }, { speaker: 'Otro', text: 'Corto' }]);
    fixture.componentRef.setInput('reservedSpeaker', 'Uno, Dos y Tres');
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const sizers = Array.from(page.querySelectorAll('.sizer'));
    expect(sizers.map(el => el.textContent)).toContain('Diálogo completo más largo');
    expect(sizers.map(el => el.textContent)).toContain('Uno, Dos y Tres');
    expect(sizers.every(el => el.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(sizers.every(el => !el.querySelector('button, a, [tabindex]'))).toBe(true);
    fixture.destroy();
  });

  it('reveals immediately with reduced motion and schedules no interval', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const fixture = await setup('Sin movimiento', true);
    expect(fixture.componentInstance.visible()).toBe('Sin movimiento');
    expect((fixture.nativeElement as HTMLElement).querySelector('.controls:not(.sizer)')).not.toBeNull();
    expect(vi.getTimerCount()).toBe(0);
    fixture.destroy();
  });
});
