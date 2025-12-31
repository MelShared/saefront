import { CButton, CInput, CModal, CSelect, CViewer } from "@/shared/shared.js";
import { getRequestById, getFilesByRequestId, putRequest } from "@/api/api.js";
import {
    icon_updateAdmin,
    icon_see_document,
    icon_document,
} from "@/assets/assets.js";

import { useRoute } from "vue-router";
import { ref } from "vue";

export default {
    data() {
        return {
            icon_updateAdmin,
            icon_see_document,
            icon_document,
            isModalVisible: false,
            selectedStatus: "",
            selectedStatusIndex: 0,
            status: [
                { value: "En trámite", text: "En trámite" },
                { value: "Aprobado", text: "Aprobado" },
                { value: "Pagado", text: "Pagado" },
                { value: "Rechazado", text: "Rechazado" },
                { value: "Transacción en Proceso", text: "Transacción en Proceso" },
            ],
            buttons: [
                // {
                //     component: "CButton",
                //     props: {
                //         title: "Cerrar",
                //         buttonClass: "DefaultButton",
                //         textClass: "DefaultButton--text",
                //     },
                //     action: this.closeModal,
                // },
            ],
            selectedPdfUrl: null, // Aquí se almacena la URL del PDF seleccionado
            request: {
                num_request: "",
                id_user: "",
                name: "",
                ci: "",
                date: "",
                topic: "",
                status: "",
                observation: "",
                memberCode: "",
                ipname: "",
                bank: "",
                account: "",
                numAccount: "",
            },
            files: {
                facturaSolicitud: "",
                documentoCedulaPersonal: "",
                documentoBancoPersonal: "",
                docuemntoRucUsuario: "",
            },
        };
    },
    components: {
        CInput,
        CSelect,
        CButton,
        CViewer,
        CModal,
    },
    setup() {
        const route = useRoute();
        const id = route.query.id;
        const selectedStatus = ref("");

        const request = ref({
            num_request: "",
            id_user: "",
            name: "",
            ci: "",
            date: "",
            topic: "",
            status: "",
            observation: "",
            memberCode: "",
            ipname: "",
            bank: "",
            account: "",
            numAccount: "",
        });

        const fetchData = async (id) => {
            try {
                const response = await getRequestById(id);
                const data = response[0];

                const formattedDate = data.fechaFinalSolicitud
                    ? new Date(data.fechaFinalSolicitud).toISOString().slice(0, 16)
                    : "";

                request.value = {
                    num_request: data.numeroSolicitud,
                    id_user: data.idUsuario,
                    name: data.nombre_completo,
                    ci: data.cedulaUsuario,
                    date: formattedDate,
                    topic: data.descripcionTipoSolicitud,
                    status: data.descripcionEstadoSolicitud,
                    observation: data.observacionSolicitud,
                    memberCode: data.codigoSocio,
                    ipname: data.ipName,
                    bank: data.nombreBanco,
                    account: data.tipoCuentaBanco,
                    numAccount: data.numeroCuenta,
                };

                selectedStatus.value = request.value.status;
            } catch (error) {
                console.error("Error al obtener los datos de la solicitud", error);
            }
        };
        fetchData(id);

        const files = ref({
            facturaSolicitud: "",
            documentoCedulaPersonal: "",
            documentoBancoPersonal: "",
            docuemntoRucUsuario: "",
        });
        const selectedPdfUrl = ref(""); // Para almacenar la URL del PDF seleccionado

        const fetchFiles = async (id) => {
            try {
                const response = await getFilesByRequestId(id);
                const filesData = response.data;
                files.value = {
                    facturaSolicitud: filesData.facturaSolicitud,
                    documentoCedulaPersonal: filesData.documentoCedulaPersonal,
                    documentoBancoPersonal: filesData.documentoBancoPersonal,
                    docuemntoRucUsuario: filesData.docuemntoRucUsuario,
                };
                selectedPdfUrl.value = filesData.facturaSolicitud;
            } catch (error) {
                console.error("Error al obtener los archivos");
            }
        };
        fetchFiles(id);
        const selectPdf = (url) => {
            selectedPdfUrl.value = url;
        };

        const sendUpdateRequest = async (id, requestStatus, observation) => {
            const now = new Date();

            // Formatear fecha y hora con padStart para garantizar dos dígitos
            const formattedDate = now.toISOString().slice(0, 19).replace("T", " ");

            const status = {
                "En trámite": 1,
                Aprobado: 3,
                Pagado: 4,
                Rechazado: 5,
                "Transacción en Proceso": 6,
            };

            try {
                const statusValue = status[requestStatus];
                await putRequest(
                    statusValue,
                    formattedDate,
                    observation,
                    id
                );
            } catch (error) {
                console.error("Error al actualizar los datos de la solicitud");
            }
        };

        return {
            id,
            request,
            selectedStatus,
            files,
            selectedPdfUrl,
            selectPdf,
            sendUpdateRequest,
        };
    },
    methods: {
        updateSelectStatus(event) {
            this.selectedStatus = event.target.value;
        },
        showModal() {
            this.isModalVisible = true;
        },
        closeModal() {
            this.isModalVisible = false;
        },
    },
};
