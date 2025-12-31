import { createRouter, createWebHistory } from "vue-router";
import { memberRoutes } from "@/Member/router/member.routes";
import { adminRoutes } from "@/Admin/router/admin.routes";
import { loginRoutes } from "@/Login/router/login.routes";
import { financialRoutes } from "@/Financial/router/financial.routes";

const routes = [...memberRoutes, ...adminRoutes, ...loginRoutes, ...financialRoutes, {
  path: '/',
  redirect: '/login'
},
{
  path: '/:pathMatch(.*)*',
  redirect: '/login'
}];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem("authToken"); // true si hay token

  // Si la ruta requiere autenticación y el usuario no está autenticado
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next({ path: '/login' });
  } else {
    next(); // Deja continuar
  }
});

export default router;
