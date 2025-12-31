import { MemberTable } from "@/Admin/components/components.admin.js";

import { getUsers } from "@/api/api.js";

import { useRouter } from "vue-router";

export default {
  data() {
    return { tableData: [] };
  },
  components: {
    MemberTable,
  },
  methods: {
    async fetchRequests() {
      try {
        const response = await getUsers();
        this.tableData = response.filter((user) => user.nombreRol === "Socio");
      } catch (error) {
        console.error("Error al obtener los socios");
      }
    },
  },
  setup() {
    const router = useRouter();
    const handleUpdateMember = (id) => {
      router.push({ path: "/admin/update-member", query: { id } });
    };

    return {
      handleUpdateMember,
    };
  },
  mounted() {
    this.fetchRequests();
  },
};
