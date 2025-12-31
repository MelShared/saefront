import { CSidebar } from "../components/components.financial.js";
import {
  logo_sayce,
  icon_home,
  icon_status,
  icon_reports,
} from "@/assets/assets.js";
import { getUser } from "@/api/api.js";
import { mapGetters, mapActions } from "vuex";

const menuAdmin = [
  { text: "Inicio", href: "/financial", imgSrc: icon_home },
  {
    text: "Estado de Solicitud",
    href: "/financial/request-table",
    imgSrc: icon_status,
  },
  {
    text: "Reportes",
    href: "/financial/reports",
    imgSrc: icon_reports,
  },
];

export default {
  name: "FinancialView",
  data() {
    return {
      logo_sayce,
      menuAdmin,
    };
  },
  computed: {
    ...mapGetters(["getUserStore"]),
    user() {
      return this.getUserStore;
    },
  },
  components: {
    CSidebar,
  },
  methods: {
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
          rol: dataUser.nombreRol,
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
