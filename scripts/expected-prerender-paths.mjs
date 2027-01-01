import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import ts from 'typescript';

const sourceRoot = new URL('../src/', import.meta.url).href;

export async function expectedPrerenderPaths() {
  // Read the actual router config without a second catalogue or an Angular build.
  // Angular resolves extensionless imports and compiles decorators; do the same here only for src/.
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier.startsWith('.') && context.parentURL?.startsWith(sourceRoot)) {
        const file = new URL(`${specifier}.ts`, context.parentURL);
        if (file.href.startsWith(sourceRoot) && existsSync(file)) return nextResolve(file.href, context);
      }
      return nextResolve(specifier, context);
    },
    load(url, context, nextLoad) {
      if (!url.startsWith(sourceRoot) || !url.endsWith('.ts')) return nextLoad(url, context);
      const source = ts.transpileModule(readFileSync(new URL(url), 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, experimentalDecorators: true },
      }).outputText;
      return { format: 'module', shortCircuit: true, source };
    },
  });
  try {
    await import('@angular/compiler');
    const { routes } = await import('../src/app/app.routes.ts');
    return routes.flatMap(({ path, redirectTo, matcher, children, loadChildren, outlet }) => {
      if (children || loadChildren || matcher) {
        throw new Error(`Actualizar la verificación para la configuración de ruta: /${path ?? '(matcher)'}`);
      }
      if (path === undefined || redirectTo !== undefined || /[:*]/.test(path) || (outlet && outlet !== 'primary')) return [];
      return [`/${path}`];
    });
  } finally {
    hooks.deregister();
  }
}

export function assertPrerenderCoverage(expected, generated) {
  const expectedSet = new Set(expected);
  const generatedSet = new Set(generated);
  const missing = [...expectedSet].filter(path => !generatedSet.has(path));
  const unexpected = [...generatedSet].filter(path => !expectedSet.has(path));
  const issues = [
    ...(missing.length ? [`Rutas no prerenderizadas: ${missing.join(', ')}`] : []),
    ...(unexpected.length ? [`Rutas prerenderizadas no declaradas: ${unexpected.join(', ')}`] : []),
  ];
  if (issues.length) throw new Error(issues.join('\n'));
}
