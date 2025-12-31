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
        currentPage: {
            type: Number,
            default: 1,
        },
    },
    components: {
        CButton,
    },
    data() {
        return {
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
            icon_update2,
            filteredData: [],
            selectedRows: [],
        };
    },
    mounted() {
        this.filteredData = this.filteredRequests;
    },
    computed: {
        filteredRequests() {
            return this.data.filter((request) => {
                const filtroFecha = this.filters.fecha
                    ? (() => {
                        const f = new Date(this.filters.fecha);
                        const localF = new Date(f.getTime() + f.getTimezoneOffset() * 60000);
                        const y = localF.getFullYear();
                        const m = String(localF.getMonth() + 1).padStart(2, "0");
                        const d = String(localF.getDate()).padStart(2, "0");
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
        allVisibleSelected() {
            return (
                this.filteredRequests.length > 0 &&
                this.filteredRequests.every((row) => this.selectedRows.includes(row))
            );
        },
        totalPages() {
            return Math.ceil(this.filteredRequests.length / this.rowsPerPage);
        },
        selectAll() {
            // Devuelve true si todas las filas están seleccionadas
            return (
                this.isDataAvailable &&
                this.filteredData.every((row) => this.selectedRows.includes(row))
            );
        },
    },
    methods: {
        toggleAll() {
            const allSelected = this.filteredRequests.every(row =>
                this.selectedRows.includes(row)
            );

            if (allSelected) {
                // Deseleccionar todos los filtrados
                this.selectedRows = this.selectedRows.filter(
                    (row) => !this.filteredRequests.includes(row)
                );
            } else {
                // Agregar todos los filtrados que no estén seleccionados aún
                const newSelection = [...this.selectedRows];
                this.filteredRequests.forEach((row) => {
                    if (!newSelection.includes(row)) {
                        newSelection.push(row);
                    }
                });
                this.selectedRows = newSelection;
            }
        },
        toggleItem(id) {
            if (this.selectedItems.includes(id)) {
                // Deseleccionar el ítem
                this.selectedItems = this.selectedItems.filter((itemId) => itemId !== id);
            } else {
                // Seleccionar el ítem
                this.selectedItems = [...this.selectedItems, id];
            }
        },
        filterData() {
            // Reinicia la paginación a la primera página al aplicar los filtros
            this.currentPage = 1;
            this.filteredData = this.filteredRequests;
        },
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.$emit("page-change", this.currentPage + 1);
            }
        },
        prevPage() {
            if (this.currentPage > 1) {
                this.$emit("page-change", this.currentPage - 1);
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
    watch: {
        filteredData() {
            // Cuando cambia la data filtrada, reevalúa si "Todos" debe estar activo
            const visibleIds = this.paginatedRequests.map((item) => item.id);
            const allVisibleSelected = visibleIds.every((id) => this.selectedItems.includes(id));
            this.selectAll = allVisibleSelected && visibleIds.length > 0;
        },
        selectedRows() {
            const checkbox = this.$refs.selectAllCheckbox;
            if (checkbox) {
                const someSelected = this.filteredRequests.some(row =>
                    this.selectedRows.includes(row)
                );
                const allSelected = this.filteredRequests.every(row =>
                    this.selectedRows.includes(row)
                );
                checkbox.indeterminate = someSelected && !allSelected;
            }
            this.$emit("selected-rows", this.selectedRows);
        },
        rowsPerPage() {
            this.currentPage = 1;
        }
    },
};
