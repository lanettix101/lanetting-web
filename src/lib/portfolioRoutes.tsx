import { lazyRoute } from './lazyRoute';

export const PortfolioRoute = lazyRoute(() => import('../pages/Portfolio'));
export const ProjectDetailRoute = lazyRoute(() => import('../pages/ProjectDetail'));
