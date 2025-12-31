import CButton from "../Button/CButton.vue";
import { logo_siss, icon_logout } from "@/assets/assets.js";
import { getUser } from "@/api/api.js";

import { mapGetters, mapActions } from "vuex";

export default {
    name: "CSidebar",
    data() {
        return {
            logo_siss,
            icon_logout,
            isCollapsed: false,
            mobileOpen: false,
        };
    },
    components: {
        CButton,
    },
    computed: {
        ...mapGetters(["getUserStore"]),
        user() {
            return this.getUserStore;
        },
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
        },
        ...mapActions(["updateUserStore"]),
        async fetchUser() {
            try {
                const response = await getUser();
                const dataUser = response[0];
                this.updateUserStore({
                    id: dataUser.idUsuario,
                    email: dataUser.correoUsuario,
                    name: dataUser.nombre_completo,
                    memberCode: dataUser.codigoSocio,
                    ci: dataUser.cedulaUsuario,
                    phone: dataUser.celularUsuario,
                    telf: dataUser.convencionalUsuario,
                });
            } catch (error) {
                console.error("Error al obtener datos del socio:", error);
            }
        },
    },
    async created() {
        await this.fetchUser();
    },
};