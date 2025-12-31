import { logo_sae, icon_logout } from "@/assets/assets.js";
import { CButton } from "@/shared/shared.js";

export default {
    name: "Sidebar",
    data() {
        return {
            logo_sae,
            icon_logout,
            isCollapsed: false,
            mobileOpen: false,
        };
    },
    props: {
        items: {
            type: Array,
            default: () => [],
        },
    },
    components: {
        CButton,
    },
    methods: {
        logout() {
            document.cookie = "cs=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

            //Limpiar los datos del store (Vuex)
            this.$store.commit("setUserStore", {}); // O el nombre de la mutación que utilizas para actualizar el estado del usuario

            //Redirigir al login principal
            this.$router.push("/login");
        },
        toggleSidebar() {
            if (window.innerWidth <= 900) {
                this.mobileOpen = !this.mobileOpen;
            } else {
                this.isCollapsed = !this.isCollapsed;
            }
        },
        closeSidebar() {
            this.mobileOpen = false;
        }
    },
};
