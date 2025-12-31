import { CSidebar } from "../components/components.admin.js";
import {
  logo_sayce,
  icon_home,
  icon_update,
  icon_status,
  icon_reports,
  icon_member,
} from "@/assets/assets.js";
import { getUser } from "@/api/api.js";
import { mapGetters, mapActions } from "vuex";

const menuAdmin = [
  { text: "Inicio", href: "/admin", imgSrc: icon_home },
  {
    text: "Modificar Datos",
    href: "/admin/table",
    imgSrc: icon_update,
  },
  {
    text: "Estado de Solicitud",
    href: "/admin/request-table",
    imgSrc: icon_status,
  },
  {
    text: "Reportes",
    href: "/admin/reports",
    imgSrc: icon_reports,
  },
  {
    text: "Socios",
    href: "/admin/member-table",
    imgSrc: icon_member,
  },
];

export default {
  name: "AdminView",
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
