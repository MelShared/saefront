import { getUserBank } from "@/api/api.js";
import { CInput } from "@/shared/shared.js";

import { mapGetters } from "vuex";

export default {
  name: "BankForm",
  data() {
    return {
      bank: {
        name: "SIN BANCO",
        account: "INEXISTENTE",
        account_num: "0",
      },
    };
  },
  components: {
    CInput,
  },
  computed: {
    ...mapGetters(["getUserStore"]),
  },
  methods: {
    async fetchUserBank(memberCode) {
      try {
        const response = await getUserBank(memberCode);
        const dataUserBank = response[0];
        this.bank = {
          name: dataUserBank.nombreBanco,
          account: dataUserBank.tipoCuentaBanco,
          account_num: dataUserBank.numeroCuenta,
        };
      } catch (error) {
        console.error("Error al obtener datos bancarios:", error);
      }
    },
  },
  watch: {
    "getUserStore.memberCode"(newMemberCode) {
      if (newMemberCode) {
        this.fetchUserBank(newMemberCode);
      }
    },
  },
  mounted() {
    if (this.getUserStore.memberCode) {
      this.fetchUserBank(this.getUserStore.memberCode);
    }
  },
};
