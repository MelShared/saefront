import Pdf from "pdf-vue3";

export default {
  components: {
    Pdf,
  },
  props: {
    pdfUrl: {
      type: String,
      required: true, // El prop pdfUrl será necesario para mostrar el PDF
    },
  },
};
