import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const PartnersPage = () => import("@/views/PartnersPage.vue");

const routes = [
  {
    path: "/",
    redirect: "/partners",
  },
  {
    path: "/partners",
    name: "partners",
    component: PartnersPage,
    meta: {
      title: "Партнёры",
      layout: "admin",
      //   requiresAuth: true,
    },
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { x: 0, y: 0 };
    }
  },
});

// делаю без логики проверки авторизации

export default router;
