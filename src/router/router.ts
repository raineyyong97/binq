import { createRouter, createWebHistory } from "vue-router";

import Menu from "@/views/menu.vue";

export const PATHS = {
  HOME: "/",
  MENU: "/menu",
  BINGSU: "/bingsu",
  ABOUT: "/about-us",
  CATERING: "/catering",
  FIND_US: "/find-us",
};

const GA_ID = "G-JK4NSKLNWE";

const routes = [
  { path: PATHS.HOME,     redirect: PATHS.BINGSU },
  { name: "menu",     path: PATHS.MENU,     component: Menu },
  { name: "bingsu",   path: PATHS.BINGSU,   component: () => import("@/views/bingsu-page.vue") },
  { name: "about",    path: PATHS.ABOUT,    component: () => import("@/views/about-page.vue") },
  { name: "catering", path: PATHS.CATERING, component: () => import("@/views/catering-page.vue") },
  { name: "find-us",  path: PATHS.FIND_US,  component: () => import("@/views/find-us-page.vue") },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    // Links like /catering#book jump to that section (offset for the sticky nav);
    // the browser back button returns to where you were; anything else starts at the top.
    if (to.hash) return { el: to.hash, top: 96, behavior: "smooth" };
    if (savedPosition) return savedPosition;
    return { top: 0 };
  },
});

router.afterEach((to) => {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("config", GA_ID, { page_path: to.fullPath });
  }
});

export { router };
