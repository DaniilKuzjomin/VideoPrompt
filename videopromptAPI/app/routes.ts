// Application route definitions
export interface RouteConfig {
  path: string;
  component: string;
  title?: string;
  protected?: boolean;
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    component: 'Index',
    title: 'Video Prompt Generator'
  },
  {
    path: '/404',
    component: 'NotFound',
    title: 'Page Not Found'
  }
  // Add more routes as needed
];