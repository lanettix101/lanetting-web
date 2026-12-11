import { PortfolioRoute, ProjectDetailRoute } from './portfolioRoutes';

export function preloadProjectDetail() {
  return ProjectDetailRoute.preload();
}

export function preloadPortfolio() {
  return PortfolioRoute.preload();
}
