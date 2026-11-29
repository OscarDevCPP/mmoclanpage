import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { isWebMcpPreviewHost, provideWebMcpPreview } from './app/webmcp-preview';

// This experimental tool is not registered on the deployed site or during prerendering.
const providers = isWebMcpPreviewHost(location.hostname)
  ? [...appConfig.providers, provideWebMcpPreview()]
  : appConfig.providers;

bootstrapApplication(App, { providers })
  .catch((err) => console.error(err));
