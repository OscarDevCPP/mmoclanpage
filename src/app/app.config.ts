import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, UrlSerializer, withInMemoryScrolling } from '@angular/router';
import { PublicUrlSerializer } from './public-url-serializer';
import { routes } from './app.routes';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    { provide: UrlSerializer, useClass: PublicUrlSerializer },
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    
  ]
};
