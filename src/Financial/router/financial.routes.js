export const financialRoutes = [
    {
        path: "/financial",
        name: "financial",
        component: () => import("../views/FinancialView.vue"),
        meta: { requiresAuth: true },
        children: [
            {
                path: "",
                name: "financial",
                component: () => import("../views/pages/Home/HomePage.vue"),
            },
            {
                path: "reports",
                namee: "reports",
                component: () => import("../views/pages/Reports/ReportsPage.vue"),
            },
            {
                path: "request-table",
                namee: "request-table",
                component: () => import("../views/pages/Request/RequestPage.vue"),
            },
            {
                path: "update-request",
                name: "update-request",
                component: () =>
                    import("../views/pages/UpdateRequest/UpdateRequest.vue"),
            },
        ]
    }
]