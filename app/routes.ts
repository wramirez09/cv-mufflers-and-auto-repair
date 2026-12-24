import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.en.tsx'),
  route('es', 'routes/home.es.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
