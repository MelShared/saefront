import { getUserById } from "@/api/api.js";
import { CButton, CInput, CSelect } from "@/shared/shared.js";
import { icon_updateAdmin } from "@/assets/assets.js";

import { useRoute } from "vue-router";
import { ref } from "vue";

export default {
  name: "UpdateForm",
  components: {
    CInput,
    CButton,
    CSelect,
  },
  data() {
    return {
      selectedRol: "",
      selectedRolIndex: 0,
      roles: [
        { value: "Administrador", text: "Administrador" },
        { value: "Financiero", text: "Financiero" },
        { value: "Gerente", text: "Gerente" },
      ],
      user: {
        firstname: "",
        middlename: "",
        lastname: "",
        lastname2: "",
        ci: "",
        rol: "",
        email: "",
      },
      icon_updateAdmin,
    };
  },
  setup() {
    const route = useRoute();
    const id = route.query.id; // Obtener el id de la URL
    const selectedRol = ref("");
    // Crear un objeto reactivo para el usuario
    const user = ref({
      firstname: "",
      middlename: "",
      lastname: "",
      lastname2: "",
      ci: "",
      rol: "",
      email: "",
    });

    const fetchData = async (id) => {
      try {
        const response = await getUserById(id);
        const data = response[0];

        // Asignar los valores a user
        user.value = {
          firstname: data.nombreUnoUsuario,
          middlename: data.nombreDosUsuario,
          lastname: data.apellidoUnoUsuario,
          lastname2: data.apellidoDosUsuario,
          ci: data.cedulaUsuario,
          rol: data.nombreRol,
          email: data.correoUsuario,
        };

        selectedRol.value = user.value.rol;
      } catch (error) {
        console.error("Error al obtener los datos del usuario", error);
      }
    };

    // Llamar a fetchData cuando el componente se monte
    fetchData(id);

    return {
      id,
      user, // Devolver el objeto user para usarlo en la plantilla
      selectedRol,
    };
  },
  methods: {
    updateSelectRol(event) {
      this.selectedRol = event.target.value; // Actualizar el rol seleccionado
    },
  },
};
