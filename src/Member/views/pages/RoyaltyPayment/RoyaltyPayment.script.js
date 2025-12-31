import { CInput, CButton, CModal, CUploader } from "@/shared/shared.js";
import {
  logo_sayce,
  icon_next,
  icon_arrow,
  icon_success,
  icon_doc,
} from "@/assets/assets.js";
import { goToRoute } from "@/utils/utils.js";
import {
  BankForm,
  RequestForm,
} from "@/Member/components/components.member.js";
import { postRequest } from "@/api/api.js";
import { mapGetters } from "vuex";

export default {
  name: "PaymentForm",
  data() {
    return {
      logo_sayce,
      icon_success,
      icon_next,
      icon_arrow,
      icon_doc,
      isModalVisible: false,
      currentModal: {
        visible: false,
        title: "",
        message: "",
        image: "",
        buttons: [],
      },
      modals: {
        success: {
          title: "¡Listo!",
          image: icon_success,
          message: "Tus datos se han guardado exitosamente",
          buttons: [
            {
              component: "CButton",
              props: {
                title: "Aceptar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: this.closeSucessModal,
            },
          ],
        },
      },
      uploader: {
        title: "Subir archivo",
        buttons: [
          {
            component: "CButton",
            props: {
              title: "Aceptar",
              buttonClass: "DefaultButton",
              textClass: "DefaultButton--text",
            },
            action: this.acceptFile,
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
      formData: {
        numRequest: "",
      },
      fileToUpload: null,
      newFileName: "",
    };
  },
  components: {
    CButton,
    CInput,
    BankForm,
    RequestForm,
    CModal,
    CUploader,
  },
  computed: {
    ...mapGetters(["getUserStore"]),
    user() {
      return this.getUserStore;
    },
  },
  methods: {
    handleFileAccepted(file) {
      this.fileToUpload = file;
      this.newFileName = file.name;
    },
    async acceptFile() {
      if (this.fileToUpload) {
        const now = new Date();

        // Formatear fecha y hora con padStart para garantizar dos dígitos
        const formattedDate = `${now.getFullYear()}-${String(
          now.getMonth() + 1
        ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
          now.getHours()
        ).padStart(2, "0")}:${String(now.getMinutes()).padStart(
          2,
          "0"
        )}:${String(now.getSeconds()).padStart(2, "0")}`;
        try {
          await postRequest(
            this.user.id,
            4,
            1,
            this.formData.numRequest,
            formattedDate,
            null,
            this.newFileName
          );
          this.openSuccessModal();
        } catch (error) {
          console.error("Error al guardar el nombre del archivo:", error);
        }
      } else {
        console.log("No se ha cargado ningún archivo.");
      }
      this.closeModal();
    },
    handleFormDataUpdate(data) {
      if (data && data.numRequest !== undefined) {
        this.formData.numRequest = data.numRequest;
      }
    },
    navigateTo(route) {
      goToRoute(this.$router, route);
    },
    closeModal() {
      this.isModalVisible = false;
    },
    openModal() {
      this.isModalVisible = true;
    },
    closeSucessModal() {
      this.currentModal.visible = false;
    },
    showModal(modalKey) {
      const modal = { ...this.modals[modalKey], visible: true };
      this.currentModal = modal;
    },
    openSuccessModal() {
      this.isModalVisible = false;
      this.showModal("success");
    },
  },
};
