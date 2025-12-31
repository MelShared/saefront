import { CInput, CButton } from "@/shared/shared.js";
import { logo_sae } from "@/assets/assets";

export default {
  name: "LoginView",
  data() {
    return {
      logo_sae,
      showMessage: false, // Controla cuándo se muestra el mensaje
      showLogo: false, // Controla cuándo se muestra el logo
      isExpanded: true, // Controla si el aside está expandido
    };
  },
  components: {
    CInput,
    CButton,
  },
  mounted() {
    this.startAnimation();
  },
  methods: {
    startAnimation() {
      // Mostrar el mensaje de bienvenida durante 2 segundos
      this.showMessage = true;
      setTimeout(() => {
        this.showMessage = false;

        // Breve pausa y luego mostrar el logo
        setTimeout(() => {
          this.showLogo = true;

          // Después de mostrar el logo durante 2 segundos, contraer aside
          setTimeout(() => {
            this.isExpanded = false; // Contrae el aside
          }, 2000); // Tiempo para que el logo se quede visible
        }, 500); // Breve pausa antes de mostrar el logo
      }, 2000); // Tiempo durante el cual el mensaje de "Bienvenido" es visible
    },
  },
};
