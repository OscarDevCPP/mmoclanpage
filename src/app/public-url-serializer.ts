import { DefaultUrlSerializer, UrlTree } from '@angular/router';

/** Keep router paths logical while emitting the site's preferred public URL. */
export class PublicUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    const boundary = url.search(/[?#]/);
    const path = boundary < 0 ? url : url.slice(0, boundary);
    const suffix = boundary < 0 ? '' : url.slice(boundary);
    return super.parse((path === '/' ? path : path.replace(/\/$/, '')) + suffix);
  }

  override serialize(tree: UrlTree): string {
    const url = super.serialize(tree);
    const boundary = url.search(/[?#]/);
    const path = boundary < 0 ? url : url.slice(0, boundary);
    const suffix = boundary < 0 ? '' : url.slice(boundary);
    return (path === '/' || path.endsWith('/') ? path : `${path}/`) + suffix;
  }
}
