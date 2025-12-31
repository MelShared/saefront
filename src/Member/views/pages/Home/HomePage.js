import { CButton, CModal } from "@/shared/shared";
import {
  icon_royalty_payment,
  icon_advance_royalties,
  icon_request_status,
  icon_update,
} from "@/assets/assets.js";
import { goToRoute } from "@/utils/utils.js";
import { checkAccess, checkAdvance, getUserByEmail, listRequest } from "@/api/api.js";
import { mapGetters } from "vuex";

export default {
  name: "HomeView",
  data() {
    return {
      icon_advance_royalties,
      icon_royalty_payment,
      icon_request_status,
      icon_update,
      currentModal: {
        visible: false,
        title: "",
        message: "",
        image: "",
        buttons: [],
      },
      modals: {
        alert: {
          message: "Estimado socio usted ya dispone de un anticipo vigente",
          buttons: [
            {
              component: "CButton",
              props: {
                title: "Aceptar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: () => this.closeModal(),
            },
          ],
        },
      },
    };
  },
  components: {
    CButton,
    CModal,
  },
  computed: {
    ...mapGetters(["getUserStore"]),
    user() {
      return this.getUserStore;
    },
  },
  methods: {
    async checkAdvanceAccess(email, idRequestType) {
      try {

        //Consultar información del usuario
        const userResponse = await getUserByEmail(email);
        const user = userResponse[0];
        console.log("Codigo socio: ", user);

        //Consultar solicitudes anteriores
        const requestResponse = await listRequest(email, idRequestType);
        console.log("Solicitudes: ", requestResponse);

        //Consultar anticipo disponible
        const advanceResponse = await checkAdvance({ codigoSocio: user.codigoSocio, idSolicitud: 'anticipo', allUsuario: user, solicitudes: requestResponse });
        console.log("Respuesta anticipo: ", advanceResponse);

        //Consulaar acceso a tipo de solicitud
        const accessResponse = await checkAccess(email, idRequestType);
        const accessValue = accessResponse[0].conteo;

        if (accessValue > 0 && advanceResponse.resultado === 0) {
          this.navigateTo("advance");
        } else {
          this.showModal("alert");
        }
      } catch (error) {
        console.error("Error al verificar acceso:", error);
      }
    },
    navigateTo(route) {
      goToRoute(this.$router, route);
    },
    showModal(modalKey) {
      const modal = { ...this.modals[modalKey], visible: true };
      this.currentModal = modal;
    },
    closeModal() {
      this.currentModal.visible = false;
    },
  },
};
