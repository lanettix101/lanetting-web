import type { ComponentType, ReactElement } from 'react';

type LoadedRoute = { default: ComponentType };
type RouteLoader = () => Promise<LoadedRoute>;

export function lazyRoute(loader: RouteLoader) {
  let loaded: ComponentType | null = null;
  let pending: Promise<LoadedRoute> | null = null;

  const preload = () => {
    pending ??= loader()
      .then((module) => {
        loaded = module.default;
        return module;
      })
      .catch((error) => {
        pending = null;
        throw error;
      });
    return pending;
  };

  return Object.assign(
    function Route(): ReactElement {
      if (!loaded) throw preload();
      const Page = loaded;
      return <Page />;
    },
    { preload },
  );
}
