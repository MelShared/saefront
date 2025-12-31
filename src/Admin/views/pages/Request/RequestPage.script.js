import { RequestTable } from "@/Admin/components/components.admin.js";

import { getRequests } from "@/api/api.js";

import { useRouter } from "vue-router";

export default {
  data() {
    return { tableData: [] };
  },
  components: {
    RequestTable,
  },
  methods: {
    async fetchRequests() {
      try {
        const response = await getRequests();
        this.tableData = response.map((item) => {
      const fecha = new Date(item.fechaFinalSolicitud);
      const localFecha = new Date(fecha.getTime() + fecha.getTimezoneOffset() * 60000);

      const anio = localFecha.getFullYear();
      const mes = String(localFecha.getMonth() + 1).padStart(2, '0');
      const dia = String(localFecha.getDate()).padStart(2, '0');

      return {
        ...item,
        fechaFinalSolicitud: `${anio}-${mes}-${dia}`, // yyyy-mm-dd
      };
    });
      } catch (error) {
        console.error("Error al obtener las solicitudes");
      }
    },
  },
  mounted() {
    this.fetchRequests();
  },
  setup() {
    const router = useRouter();
    const handleUpdateRequest = (id) => {
      router.push({ name: "admin-update-request", query: { id } });
    };

    return {
      handleUpdateRequest,
    };
  },
};
