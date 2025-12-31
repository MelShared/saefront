import { getUserById, putUserById } from "@/api/api.js";
import { CButton, CInput, CModal } from "@/shared/shared.js";
import { icon_updateAdmin, icon_next, icon_success } from "@/assets/assets";
import { goToRoute } from "@/utils/navigation.utils.js";

import { useRoute } from "vue-router";
import { ref } from "vue";

export default {
  components: {
    CInput,
    CButton,
    CModal,
  },
  data() {
    return {
      icon_updateAdmin,
      icon_next,
      user: {
        idUser: "",
        names: "",
        name: "",
        middlename: "",
        lastNames: "",
        lastname: "",
        surname: "",
        ci: "",
        email: "",
        ipname: "",
        telf: "",
        phone: "",
      },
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
          message: "Los datos se han guardado exitosamente",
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
          message:
            "¿Estás seguro de que deseas guardar los cambios realizados?",
          buttons: [
            {
              component: "CButton",
              props: {
                title: "Aceptar",
                buttonClass: "DefaultButton",
                textClass: "DefaultButton--text",
              },
              action: this.submitForm,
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
  setup() {
    const route = useRoute();
    const id = route.query.id;

    const user = ref({
      idUser: "",
      names: "",
      lastNames: "",
      ci: "",
      email: "",
      ipname: "",
      telf: "",
      phone: "",
    });

    const fetchData = async (id) => {
      try {
        const response = await getUserById(id);
        const data = response[0];
        user.value = {
          idUser: id,
          names: data.nombres,
          lastNames: data.apellidos,
          ci: data.cedulaUsuario,
          email: data.correoUsuario,
          ipname: data.ipName,
          telf: data.convencionalUsuario,
          phone: data.celularUsuario,
        };
      } catch (error) {
        console.error("Error al obtener los datos del usuario");
      }
    };

    fetchData(id);

    return {
      id,
      user,
    };
  },
  methods: {
    async submitForm() {
      const formData = {
        idUser: this.user.idUser,
        name: this.user.name,
        middlename: this.user.middlename,
        lastname: this.user.lastname,
        surname: this.user.surname,
        ci: this.user.ci,
        email: this.user.email,
        ipname: this.user.ipname,
        telf: this.user.telf,
        phone: this.user.phone,
      };
      try {
        await putUserById(
          formData.idUser,
          formData.name,
          formData.middlename,
          formData.lastname,
          formData.surname,
          formData.ci,
          formData.email,
          formData.ipname,
          formData.telf,
          formData.phone
        );
        this.showModal("success");
      } catch (error) {
        console.error("Error al enviar formulario:", error);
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
    updateNames(event) {
      const fullName = event.target.value.trim();
      const nameParts = fullName.split(" ");

      if (nameParts.length >= 2) {
        // Si hay al menos dos partes en el nombre
        this.user.name = nameParts[0]; // Asignar la primera parte al campo de nombres
        this.user.middlename = nameParts.slice(1).join(" "); // Asignar las partes restantes como segundo nombre
      } else {
        // Si solo hay una parte, asignar todo a nombres
        this.user.name = fullName;
        this.user.middlename = ""; // Dejar el segundo nombre vacío
      }
    },
    updateLastnames(event) {
      const fullLastName = event.target.value.trim();
      const lastNameParts = fullLastName.split(" ");
      if (lastNameParts.length >= 2) {
        // Si hay al menos dos partes en el apellido
        this.user.lastname = lastNameParts[0]; // Asignar la primera parte al campo de apellidos
        this.user.surname = lastNameParts.slice(1).join(" "); // Asignar las partes restantes como segundo apellido
      } else {
        // Si solo hay una parte, asignar todo a apellidos
        this.user.lastname = fullLastName;
        this.user.surname = ""; // Dejar el segundo apellido vacío
      }
    },
    updateCi(event) {
      this.user.ci = event.target.value;
    },
    updateIpname(event) {
      this.user.ipname = event.target.value;
    },
    updateTelf(event) {
      this.user.telf = event.target.value;
    },
    updatePhone(event) {
      this.user.phone = event.target.value;
    },
  },
};
