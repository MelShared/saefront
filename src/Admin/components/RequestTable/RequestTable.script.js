import { CButton } from "@/shared/shared.js";
import { goToRoute } from "@/utils/navigation.utils.js";
import { icon_update2 } from "@/assets/assets.js";

export default {
  name: "RequestTable",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    rowsPerPage: {
      type: Number,
      default: 10,
    },
  },
  components: {
    CButton,
  },
  data() {
    return {
      currentPage: 1,
      filters: {
        noSolicitud: "",
        socio: "",
        ip: "",
        codigo: "",
        cedula: "",
        asunto: "",
        estado: "",
        fecha: "",
      },
      visibleFilters: {
        noSolicitud: false,
        socio: false,
        ip: false,
        codigo: false,
        cedula: false,
        asunto: false,
        estado: false,
        fecha: false,
      },
      icon_update2,
    };
  },
  computed: {
    filteredRequests() {
      return this.data.filter((request) => {
        const filtroFecha = this.filters.fecha
          ? (() => {
            const f = new Date(this.filters.fecha);
            const localF = new Date(f.getTime() + f.getTimezoneOffset() * 60000);
            const y = localF.getFullYear();
            const m = String(localF.getMonth() + 1).padStart(2, '0');
            const d = String(localF.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
          })()
          : "";

        return (
          (request.numeroSolicitud?.toString() || "").includes(this.filters.noSolicitud) &&
          (request.nombre_completo?.toLowerCase() || "").includes(this.filters.socio.toLowerCase()) &&
          (request.ipName?.toLowerCase() || "").includes(this.filters.ip.toLowerCase()) &&
          (request.codigoSocio?.toLowerCase() || "").includes(this.filters.codigo.toLowerCase()) &&
          (request.cedulaUsuario?.toLowerCase() || "").includes(this.filters.cedula.toLowerCase()) &&
          (this.filters.asunto === "" || request.descripcionTipoSolicitud === this.filters.asunto) &&
          (this.filters.estado === "" || request.descripcionEstadoSolicitud === this.filters.estado) &&
          (filtroFecha === "" || request.fechaFinalSolicitud === filtroFecha)
        );
      });
    },
    paginatedRequests() {
      const start = (this.currentPage - 1) * this.rowsPerPage;
      const end = start + this.rowsPerPage;
      return this.filteredRequests.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredRequests.length / this.rowsPerPage);
    },
  },
  methods: {
    filterData() {
      this.currentPage = 1;
    },
    toggleFilterInput(column) {
      this.visibleFilters[column] = !this.visibleFilters[column];
    },
    closeFilter(column) {
      this.visibleFilters[column] = false;
      this.filters[column] = "";
      this.filterData();
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    editRequest(id) {
      // Lógica para editar la solicitud
      console.log("Editar solicitud con ID:", id);
    },
    navigateTo(route, id) {
      goToRoute(this.$router, route);
      this.$emit("update-request", id);
    },
  },
};
