import { createBrowserRouter } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import Home from '@/pages/home';
import Detail from '@/pages/detail';

// 路由配置
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/detail',
    element: <Detail />,
  },
  {
    path: '*',
    element: <Home />, // 404 重定向到首页
  },
];

// 创建路由实例
export const router = createBrowserRouter(routes);