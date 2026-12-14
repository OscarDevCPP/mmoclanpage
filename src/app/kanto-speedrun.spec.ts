import { GUIDE_CATALOG, GUIDES } from './guide-catalog';
import { guideRoutes } from './guide-routing';
import { KantoChapterOne, KantoChapterTwo, KantoChapterThree, KantoChapterFour } from './kanto-speedrun';

describe('Guía Speedrun de Kanto', () => {
  it('tiene una sola entrada y cuatro destinos ordenados', () => {
    const entry = GUIDE_CATALOG.speedrunKanto;
    expect(GUIDES.filter(item => item.topicsId === entry.topicsId)).toHaveLength(1);
    const paths = entry.contents.map(item => item.path);
    expect(paths).toEqual(['/compendio/pve/speedrun-kanto', ...['lavanda-azulona', 'fucsia-azafran', 'canela-liga'].map(slug => `/compendio/pve/speedrun-kanto/${slug}`)]);
    expect(guideRoutes([entry]).map(route => `/${route.path}`)).toEqual(paths);
  });
  it('mantiene secciones y anclas coherentes en cada capítulo', () => {
    const chapters = [new KantoChapterOne(), new KantoChapterTwo(), new KantoChapterThree(), new KantoChapterFour()];
    chapters.forEach((chapter, index) => {
      expect(chapter.guide.path).toBe(GUIDE_CATALOG.speedrunKanto.contents[index].path);
      expect(chapter.guide.contents.map(section => section.id)).toEqual(chapter.guide.sections.map(section => section.id));
    });
  });
});
