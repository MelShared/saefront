export const loginRoutes = [
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
    meta: { requiresAuth: false },
    children: [
      {
        path: "",
        name: "signIn",
        component: () => import("../components/SignIn/SignIn.vue"),
      },
    ],
  },
];
