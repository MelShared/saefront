import { CButton } from "@/shared/shared.js";
//import { goToRoute } from "@/utils/navigation.utils.js";
import { icon_update2 } from "@/assets/assets.js";

export default {
    name: "AdminTable",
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
                role: "",
                name: "",
                cedula: "",
                email: "",
            },
            visibleFilters: {
                role: false,
                name: false,
                cedula: false,
                email: false,
            },
            icon_update2,
        };
    },
    computed: {
        filteredData() {
            return this.data.filter((item) => {
                return (
                    (this.filters.role === "" || item.nombreRol === this.filters.role) &&
                    (item.nombre_completo?.toLowerCase() || "").includes(this.filters.name.toLowerCase()) &&
                    (item.cedulaUsuario?.toLowerCase() || "").includes(this.filters.cedula.toLowerCase()) &&
                    (item.correoUsuario?.toLowerCase() || "").includes(this.filters.email.toLowerCase())
                );
            });
        },
        paginatedData() {
            const start = (this.currentPage - 1) * this.rowsPerPage;
            const end = start + this.rowsPerPage;
            return this.filteredData.slice(start, end);
        },
        totalPages() {
            return Math.ceil(this.filteredData.length / this.rowsPerPage);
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
        changePage(page) {
            if (page >= 1 && page <= this.totalPages) {
                this.currentPage = page;
            }
        },
        navigateTo(route, id) {
            //goToRoute(route, { id });
            this.$emit("update-item", id);
        },
    },
};