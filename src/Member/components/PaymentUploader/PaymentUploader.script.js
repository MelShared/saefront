import { CUploader } from "@/shared/shared.js";

export default {
  name: "PaymentUploader",
  components: {
    CUploader,
  },
  methods: {
    handleFile(file) {
      console.log("Archivo seleccionado:", file);
      // Maneja el archivo cargado aquí
    },
  },
};
