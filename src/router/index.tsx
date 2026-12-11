import { createHashRouter } from 'react-router-dom'
import App from '../App'
import HomeView from '../views/HomeView'
import { ROUTES } from '../config/site'

/**
 * 用 hash 路由（#/）以兼容 GitHub Pages 静态部署。
 * App 作为布局壳，子路由渲染进 <Outlet />。
 */
const router = createHashRouter([
  {
    element: <App />,
    hydrateFallbackElement: <span className="sr-only" role="status">Loading…</span>,
    children: [
      { path: ROUTES.home, element: <HomeView /> },
      {
        path: ROUTES.life,
        lazy: async () => ({ Component: (await import('../views/LifeView')).default }),
      },
      {
        path: ROUTES.gadgets,
        lazy: async () => ({ Component: (await import('../views/GadgetsView')).default }),
      },
      {
        path: ROUTES.playground,
        lazy: async () => ({ Component: (await import('../views/PlaygroundView')).default }),
      },
      // 兜底：任何未知路径回首页
      { path: ROUTES.fallback, element: <HomeView /> },
    ],
  },
])

export default router
