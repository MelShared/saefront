import { CTable, CInput, CButton } from "@/shared/shared";
import { icon_search, icon_exit } from "@/assets/assets";

import { mapGetters } from "vuex";
import { getUserRequests } from "@/api/member/member.api";
import { goToRoute } from "@/utils/utils.js";

export default {
    name: "PaymentApplication",
    data() {
        return {
            tableData: [],
            icon_search,
            icon_exit,
            rowsPerPage: 5,
        };
    },
    components: {
        CButton,
        CInput,
        CTable,
    },
    computed: {
        ...mapGetters(["getUserStore"]),
    },
    methods: {
        async fetchUserRequests(memberCode) {
            try {
                const response = await getUserRequests(memberCode);
                const dataUserRequests = response;
                this.tableData = dataUserRequests;
            } catch (error) {
                console.error("Error al obtener las solicitudes del socio", error);
            }
        },
        navigateTo(route) {
            goToRoute(this.$router, route);
        },
        onRowsPerPageChange() {
            // No need to do anything, v-model updates rowsPerPage
        },
    },
    watch: {
        "getUserStore.memberCode"(newMemberCode) {
            if (newMemberCode) {
                this.fetchUserRequests(newMemberCode);
            }
        },
    },
    mounted() {
        if (this.getUserStore.memberCode) {
            this.fetchUserRequests(this.getUserStore.memberCode);
        }
    },
};
