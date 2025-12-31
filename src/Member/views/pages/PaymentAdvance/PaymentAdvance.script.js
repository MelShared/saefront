import { icon_next, icon_success, icon_cancel } from "@/assets/assets.js";
import { CModal, CInput, CButton } from "@/shared/shared.js";
import {
  BankForm,
  RequestForm,
} from "@/Member/components/components.member.js";
import { goToRoute } from "@/utils/utils.js";
import { getAmount } from "@/api/api.js";

import { mapGetters } from "vuex";

export default {
  name: "PaymentAdvance",
  data() {
    return {
      icon_next,
      icon_cancel,
      icon_success,
      amount: "",
      currentModal: {
        visible: false,
        title: "",
        message: "",
        image: "",
        buttons: [],
      },
      modals: {
        success: {
          title: "Su solicitud ha sido enviada con éxito.",
          image: icon_success,
          buttons: [
            {
              component: "CButton",
              props: {
                title: "Aceptar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: this.closeModal,
            },
          ],
        },
        alert: {
          message: "Estimado socio registre su cuenta bancaria",
          buttons: [
            {
              component: "CButton",
              props: {
                title: "Aceptar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: this.openSuccessModal,
            },
            {
              component: "CButton",
              props: {
                title: "Cancelar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: this.closeModal,
            },
          ],
        },
      },
    };
  },
  components: {
    CButton,
    CInput,
    CModal,
    BankForm,
    RequestForm,
  },
  computed: {
    ...mapGetters(["getUserStore"]),
    user() {
      return this.getUserStore;
    },
  },
  methods: {
    async fetchAmount(memberCode) {
      try {
        const response = await getAmount(memberCode);
        const dataAmount = response[0];
        this.amount = dataAmount.montoAPMostrar;
      } catch (error) {
        console.error("Error al obtener los datos de monto");
      }
    },
    showModal(modalKey) {
      const modal = { ...this.modals[modalKey], visible: true };
      this.currentModal = modal;
    },
    closeModal() {
      this.currentModal.visible = false;
    },
    openSuccessModal() {
      this.closeModal();
      this.showModal("success");
    },
    navigateTo(route) {
      goToRoute(this.$router, route);
    },
  },
  watch: {
    "getUserStore.memberCode"(newMemberCode) {
      if (newMemberCode) {
        this.fetchAmount(newMemberCode);
      }
    },
  },
  mounted() {
    if (this.getUserStore.memberCode) {
      this.fetchAmount(this.getUserStore.memberCode);
    }
  },
};
