import AdminTable from "@/Admin/components/AdminTable/AdminTable.vue";
import { getUsers } from "@/api/api.js";

import { useRouter } from "vue-router";

export default {
  data() {
    return { tableData: [] };
  },
  components: {
    AdminTable,
  },
  methods: {
    async fetchUsers() {
      try {
        const response = await getUsers();
        this.tableData = response.filter(
          (user) =>
            user.nombreRol === "Administrador" ||
            user.nombreRol === "Financiero" ||
            user.nombreRol === "Gerente"
        );
      } catch (error) {
        console.error("Error al obtener a los usuarios");
      }
    },
  },
  setup() {
    const router = useRouter();
    const handleUpdateItem = (id) => {
      router.push({ path: "/admin/updateAdmin", query: { id } });
    };

    return {
      handleUpdateItem,
    };
  },
  mounted() {
    this.fetchUsers();
  },
};
