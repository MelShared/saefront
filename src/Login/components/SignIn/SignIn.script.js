import { CButton, CInput } from "@/shared/shared.js";
import { auth } from "@/api/api.js";
import { jwtDecode } from "jwt-decode";

export default {
  name: "SignIn",
  data() {
    return {
      user: {
        ci: "",
        password: "",
      },
    };
  },
  components: {
    CInput,
    CButton,
  },
  methods: {
    async signIn() {
      const data = { ci: this.user.ci, password: this.user.password };
      try {
        const response = await auth(data.ci, data.password);
        const token = response.token;
        localStorage.setItem("authToken", token);
        const decoded = jwtDecode(token);
        if (response.message !== "Autenticación exitosa") {
          return alert("Contraseña o usuario incorrecto");
        }
        
        // if (decoded.rol !== "Activo") {
        //   return alert("Tu cuenta no está activa.");
        // }
        
        const routeMap = {
          1: "home",
          2: "admin",
          3: "financial"
        };
        
        const routeName = routeMap[decoded.userRol] || "home";
        this.$router.push({ name: routeName });        
      } catch (error) {
        console.error("Error al ingresar", error);
      }
    },
    updateCi(event) {
      this.user.ci = event.target.value;
    },
    updatePassword(event) {
      this.user.password = event.target.value;
    },
  },
};
