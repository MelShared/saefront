import { CInput } from "@/shared/shared.js";
import { getCurrentDateTime, generateCode } from "@/utils/utils.js";
import { getRequestModel } from "@/api/api.js";

import { mapGetters } from "vuex";

export default {
  name: "RequestForm",
  props: {
    model_type: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      currentDateTime: getCurrentDateTime(),
      request: { num: "", type: "" },
      localNumRequest: "",
    };
  },
  components: {
    CInput,
  },
  computed: {
    ...mapGetters(["getUserStore"]),
    user() {
      return this.getUserStore;
    },
  },
  methods: {
    async fetchRequestModel(memberCode, type) {
      try {
        const response = await getRequestModel(type);
        const dataRequestModel = response[0];
        this.request = {
          num: generateCode(
            dataRequestModel.sistemaSolicitud,
            memberCode,
            dataRequestModel.tramiteSolicitud,
            dataRequestModel.codigoSolicitud
          ),
          type: dataRequestModel.descripcionTipoSolicitud,
        };
        this.localNumRequest = this.request.num;
        this.updateData();
      } catch (error) {
        console.error("Error al obtener los datos del modelo de solicitud");
      }
    },
    updateData() {
      this.$emit("updateFormData", {
        numRequest: this.localNumRequest,
      });
    },
  },
  watch: {
    "getUserStore.memberCode"(newMemberCode) {
      if (newMemberCode) {
        this.fetchRequestModel(newMemberCode, this.model_type);
      }
    },
  },
  mounted() {
    if (this.getUserStore.memberCode) {
      this.fetchRequestModel(this.getUserStore.memberCode, this.model_type);
    }
  },
};
