import { TestBed } from '@angular/core/testing';
import { describeRequirement, PokemonBuild, PokemonBuildCard, STATS } from './pokemon-build';
import { itemIcon, pokemonSprite } from './pokemon-icons';

describe('Ficha Pokémon reutilizable', () => {
  it('distingue valores, límites y reglas sin depender de la guía', () => {
    expect(describeRequirement({kind:'range', min:{value:4,inclusive:false}, max:{value:9,inclusive:true}})).toBe('> 4 y ≤ 9');
    expect(describeRequirement({kind:'range', min:{value:4,inclusive:true}, max:{value:9,inclusive:false}})).toBe('≥ 4 y < 9');
    expect(describeRequirement({kind:'exact',value:'Firme'})).toBe('Firme');
    expect(describeRequirement({kind:'allowed',values:['Firme','Huraña']})).toBe('Firme o Huraña');
    expect(describeRequirement({kind:'stat-rule',increases:'Ataque',doesNotDecrease:'Defensa Especial'})).toBe('Sube Ataque; no baja Defensa Especial');
    expect(describeRequirement({kind:'stat-rule',increases:'Ataque'})).toBe('Sube Ataque');
    expect(describeRequirement({kind:'exact',value:'Objeto',optional:true})).toBe('Objeto (opcional)');
    expect(describeRequirement({kind:'exact',value:31,recommended:true})).toBe('31 (recomendado)');
    expect(describeRequirement({kind:'any'})).toBe('Indiferente');
    expect(describeRequirement({kind:'unknown'})).toBe('Sin información');
  });
  it('compacta exclusivamente límites inclusivos redundantes de IV', () => {
    const card = TestBed.createComponent(PokemonBuildCard).componentInstance;
    const bounds = {kind:'range', min:{value:0,inclusive:true}, max:{value:31,inclusive:true}} as const;
    expect(card.compact(bounds, true)).toBe('-');
    expect(card.compact(bounds)).toBe('≥ 0 y ≤ 31');
    expect(card.compact({kind:'range',min:{value:0,inclusive:true},max:{value:25,inclusive:true}}, true)).toBe('≤ 25');
    expect(card.compact({kind:'exact',value:31,optional:true})).toBe('31 *');
    expect(card.compact({kind:'unknown'})).toBe('-');
    expect(card.compact({kind:'any'})).toBe('-');
    expect(card.accessible({kind:'unknown'})).toBe('Sin información');
    expect(card.accessible({kind:'any'})).toBe('Indiferente');
    expect(card.compact({kind:'range',min:{value:10,inclusive:true},max:{value:31,inclusive:true}}, true)).toBe('≥ 10');
    expect(card.compact({kind:'range',min:{value:0,inclusive:false},max:{value:31,inclusive:false}}, true)).toBe('> 0 y < 31');
  });
  it('muestra el sprite de la forma correcta y conserva los requisitos si falla un icono', () => {
    const unknown = { kind: 'unknown' } as const;
    const stats = Object.fromEntries(STATS.map(stat => [stat, unknown])) as PokemonBuild['iv'];
    const example: PokemonBuild = { name: 'Rotom Lavado', iv: stats, ev: stats, nature: unknown,
      ability: unknown, item: { kind: 'exact', value: 'Tabla Linfa' }, moves: [] };
    const fixture = TestBed.createComponent(PokemonBuildCard);
    fixture.componentRef.setInput('build', example);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('details')?.open).toBe(false);
    const portrait = element.querySelector<HTMLImageElement>('summary .build-portrait .pokemon-api-sprite')!;
    expect(portrait.getAttribute('src')).toMatch(/black-white\/10009\.png$/);
    const compactItem = portrait.nextElementSibling!;
    expect(compactItem.querySelector('.item-sprite')?.getAttribute('src')).toMatch(/items\/splash-plate\.png$/);
    expect(compactItem.querySelector('.item-sprite')?.classList.contains('pokemon-api-sprite')).toBe(false);
    portrait.dispatchEvent(new Event('load'));
    fixture.detectChanges();
    expect(portrait.classList.contains('pokemon-sprite-loaded')).toBe(true);
    portrait.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(element.querySelector('summary .pokemon-sprite')?.getAttribute('src')).toBe('pokemon-generic.svg');
    expect(element.querySelector('summary .pokemon-api-sprite')).toBeNull();
    expect([...element.querySelectorAll('.build-preview [aria-hidden="true"]')].map(node => node.textContent?.trim()))
      .toEqual(['IV: —', 'EV: —', 'Nat.: -']);
    element.querySelector('summary')!.click();
    expect(element.querySelector('details')?.open).toBe(true);
    const icon = element.querySelector<HTMLImageElement>('.held-item .item-sprite')!;
    expect(icon.alt).toBe('');
    icon.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(element.querySelector('.item-sprite')).toBeNull();
    expect(element.querySelector('.held-item dd')?.textContent?.trim()).toBe('Tabla Linfa');
    expect(element.querySelectorAll('tbody tr')).toHaveLength(6);
    fixture.componentRef.setInput('build', {...example, item: { kind: 'exact', value: 'Gafas Elegidas' }});
    fixture.detectChanges();
    expect(element.querySelector('.held-item .item-sprite')?.getAttribute('src')).toMatch(/choice-specs\.png$/);
  });

  it('agrupa IV exactos sin perder ceros, rangos, recomendaciones ni alternativas de naturaleza', () => {
    const none = { kind: 'any' } as const;
    const stats = Object.fromEntries(STATS.map(stat => [stat, none])) as PokemonBuild['iv'];
    const n = (value: number) => ({ kind: 'exact', value } as const);
    const build: PokemonBuild = {
      name: 'Ejemplo', ability: none, item: { kind: 'exact', value: 'Manto Encubierto' }, moves: [],
      iv: { ...stats, PS: n(31), Ataque: n(31), Defensa: { kind: 'range', min: { value: 20, inclusive: true } },
        Velocidad: { ...n(0), recommended: true } },
      ev: { ...stats, Ataque: n(252), Velocidad: n(252) },
      nature: { kind: 'allowed', values: ['Firme', 'Alegre'] },
    };
    const fixture = TestBed.createComponent(PokemonBuildCard);
    fixture.componentRef.setInput('build', build);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect([...element.querySelectorAll('.build-preview [aria-hidden="true"]')].map(node => node.textContent?.trim()))
      .toEqual(['IV: 2×31 PS/Atq / ≥ 20 Def / 0 rec. Vel.', 'EV: 252 Atq / 252 Vel.', 'Nat.: Firme/Alegre']);
    expect(element.querySelectorAll('.loadout dd')[1]?.textContent).toContain('Firme/Alegre');
    const natureViews = [element.querySelector('.build-preview .preview-field:last-child [aria-hidden="true"]')!, element.querySelectorAll('.loadout dd')[1]];
    for (const view of natureViews) {
      expect([...view.querySelectorAll('.nature-name')].map(node => node.textContent)).toEqual(['Firme/', 'Alegre']);
      expect(view.querySelectorAll('wbr')).toHaveLength(1);
    }
    expect(element.querySelectorAll('.loadout dd')[1].getAttribute('aria-label')).toBe('Firme/Alegre');
    expect(element.querySelector('.build-preview .preview-field:last-child .visually-hidden')?.textContent).toContain('Firme/Alegre');
    expect(element.querySelector('.build-preview .visually-hidden')?.textContent).toContain('Velocidad: 0 (recomendado)');
    expect(element.querySelector('.build-portrait .preview-item .item-sprite')?.getAttribute('src')).toMatch(/covert-cloak\.png$/);
    expect(element.querySelector('.build-portrait .preview-item [aria-hidden="true"]')).toBeNull();
    expect(element.querySelector('.preview-item .visually-hidden')?.textContent).toContain('Objeto: Manto Encubierto');
  });

  it('oculta solo por opt-in los campos y estadísticas sin valores concretos', () => {
    const unknown = { kind: 'unknown' } as const;
    const any = { kind: 'any' } as const;
    const stats = Object.fromEntries(STATS.map(stat => [stat, unknown])) as PokemonBuild['iv'];
    const build: PokemonBuild = { name: 'Ejemplo', iv: stats, ev: stats, nature: unknown, ability: any, item: unknown, moves: [{ kind: 'exact', value: 'Surf' }] };
    const fixture = TestBed.createComponent(PokemonBuildCard);
    fixture.componentRef.setInput('build', build);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.build-preview .preview-field')).toHaveLength(3);
    expect(element.querySelectorAll('.loadout > div')).toHaveLength(3);
    expect(element.querySelectorAll('tbody tr')).toHaveLength(6);
    fixture.componentRef.setInput('hideUnspecified', true);
    fixture.detectChanges();
    expect(element.querySelector('.build-preview')?.textContent).toContain('IV: —');
    expect(element.querySelector('.build-preview')?.textContent).toContain('EV: —');
    expect(element.querySelector('.loadout')).toBeNull();
    expect(element.querySelector('table')).toBeNull();
    expect(element.querySelector('[aria-label="IV: Sin información"]')).toBeTruthy();
    expect(element.querySelector('[aria-label="EV: Sin información"]')).toBeTruthy();
    expect(element.querySelector('.moves')?.textContent).toContain('Surf');
    fixture.componentRef.setInput('build', { ...build, nature: { kind: 'exact', value: 'Modesta' }, ability: { kind: 'exact', value: 'Cura Natural' }, iv: { ...stats, Velocidad: { kind: 'exact', value: 31 } } });
    fixture.detectChanges();
    expect(element.querySelectorAll('.build-preview .preview-field')).toHaveLength(3);
    expect(element.querySelector('.build-preview')?.textContent).toContain('31');
    expect(element.querySelector('.loadout')?.textContent).toContain('Modesta');
    expect(element.querySelector('.loadout')?.textContent).toContain('Cura Natural');
    expect(element.querySelector('.held-item')).toBeNull();
    expect(element.querySelectorAll('tbody tr')).toHaveLength(6);
  });

  it('mantiene ambas familias y los ceros con y sin modo compacto o desplegable', () => {
    const unknown = { kind: 'unknown' } as const;
    const empty = Object.fromEntries(STATS.map(stat => [stat, unknown])) as PokemonBuild['iv'];
    const real = { ...empty, Velocidad: { kind: 'exact' as const, value: 0 } };
    for (const hide of [false, true]) for (const collapsible of [false, true]) {
      for (const [iv, ev, missingIv, missingEv] of [[empty, empty, true, true], [empty, real, true, false], [real, empty, false, true], [real, real, false, false]] as const) {
        const fixture = TestBed.createComponent(PokemonBuildCard);
        fixture.componentRef.setInput('build', { name: 'Ejemplo', iv, ev, nature: unknown, ability: unknown, item: unknown, moves: [] });
        fixture.componentRef.setInput('hideUnspecified', hide);
        fixture.componentRef.setInput('collapsible', collapsible);
        fixture.detectChanges();
        const element = fixture.nativeElement as HTMLElement;
        if (collapsible) {
          const preview = element.querySelector('.build-preview')!;
          expect(preview.textContent).toContain(missingIv ? 'IV: —' : '0 Vel.');
          expect(preview.textContent).toContain(missingEv ? 'EV: —' : '0 Vel.');
          element.querySelector('summary')!.click();
          expect(element.querySelector('details')?.open).toBe(true);
        }
        expect(!!element.querySelector('[aria-label="IV: Sin información"]')).toBe(missingIv);
        expect(!!element.querySelector('[aria-label="EV: Sin información"]')).toBe(missingEv);
        if (!missingIv || !missingEv) expect(element.querySelector('table')?.textContent).toContain('0');
        fixture.destroy();
      }
    }
  });

  it('conserva las formas y usa iconos para equivalentes confirmados, no para objetos ausentes', () => {
    expect(pokemonSprite('Typhlosion ×2')).toBe(pokemonSprite('Typhlosion'));
    expect(pokemonSprite('Mr. Mime')).toMatch(/122\.png$/);
    expect(itemIcon('Amuleto')).toMatch(/cleanse-tag\.png$/);
    expect(itemIcon('Manto Encubierto')).toBe(itemIcon('Capa Furtiva'));
    expect(itemIcon('Póliza de Tipo')).toMatch(/weakness-policy\.png$/);
    expect(itemIcon('Sin objeto')).toBeUndefined();
  });

  it('renderiza un ejemplo ajeno a Los seis pilares y un recurso alternativo', () => {
    const unknown = {kind:'unknown'} as const;
    const stats = Object.fromEntries(STATS.map(stat => [stat, unknown])) as PokemonBuild['iv'];
    const example: PokemonBuild = {name:'Ejemplo',iv:{...stats,PS:{kind:'range',min:{value:5,inclusive:false}}},ev:stats,nature:{kind:'stat-rule',increases:'Ataque'},ability:unknown,item:{kind:'allowed',values:['Objeto A','Objeto B'],optional:true},moves:[{kind:'allowed',values:['Movimiento A','Movimiento B']},{kind:'any'},unknown]};
    const fixture = TestBed.createComponent(PokemonBuildCard);
    fixture.componentRef.setInput('build', example);
    fixture.componentRef.setInput('collapsible', false);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Objeto A o Objeto B *');
    expect(element.textContent).toContain('Movimiento A o Movimiento B');
    expect(element.querySelector('[aria-label=Indiferente]')?.textContent).toBe('-');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('pokemon-generic.svg');
    expect(element.querySelector('td')?.getAttribute('aria-label')).toContain('mayor que 5');
    expect(element.querySelector('details')).toBeNull();
    expect([...element.querySelectorAll('tbody th')].map(x => x.textContent?.trim())).toEqual(['PS','Atq','Def','Atq. Esp','Def. Esp','Vel.']);
    expect([...element.querySelectorAll('tbody th span')].map(x => x.getAttribute('aria-label'))).toEqual(STATS);
    fixture.componentRef.setInput('build', {...example, note:'   '}); fixture.detectChanges();
    expect(element.querySelector('details')).toBeNull();
    fixture.componentRef.setInput('build', {...example, note:'Nota'}); fixture.detectChanges();
    expect(element.querySelector('details')?.open).toBe(false);
    element.querySelector('summary')!.click();
    expect(element.querySelector('details')?.open).toBe(true);
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('');
    expect(element.querySelector('img')?.classList.contains('pokemon-api-sprite')).toBe(false);
  });
});
