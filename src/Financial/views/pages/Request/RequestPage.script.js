import { RequestTable } from "@/Financial/components/components.financial.js";
import { CButton, CInput, CModal } from "@/shared/shared.js";
import { getRequests, changeStateRequest, sendEmailNotification } from "@/api/api.js";
import { useRouter } from "vue-router";
import { icon_transaction, icon_dollar, icon_excel, icon_search } from "@/assets/assets.js";
import * as XLSX from "xlsx";

export default {
    components: {
        RequestTable,
        CButton,
        CInput,
        CModal
    },
    data() {
        return {
            tableData: [],
            selectedFromChild: [],
            icon_transaction,
            icon_dollar,
            icon_excel,
            rowsPerPage: 5,
            currentPage: 1,
            searchText: '',
            currentModal: {
                visible: false,
                title: "",
                message: "",
                image: "",
                buttons: [],
            },
            modals: {
                confirmStateChange: {
                    title: "AVISO",
                    message: "¿Estás seguro que quieres cambiar el estado de las solicitudes seleccionadas?",
                    buttons: [],
                },
            },
            pendingStateChange: null,
            icon_search
        };
    },
    computed: {
        filteredItems() {
            const search = this.searchText.trim().toUpperCase();
            if (!search) return this.tableData;

            return this.tableData.filter(item =>
                Object.values(item).some(value =>
                    String(value).toUpperCase().includes(search)
                )
            );
        },
        totalPages() {
            return Math.ceil(this.filteredItems.length / this.rowsPerPage);
        },
    },
    methods: {
        openChangeStateModal(idState) {
            this.pendingStateChange = idState;

            // Definir mensaje personalizado según el idState
            let estadoTexto = "";
            if (idState === 6) {
                estadoTexto = "Transacción en Proceso";
            } else if (idState === 3) {
                estadoTexto = "Pagado";
            }

            // Actualizamos el contenido del modal
            this.modals.confirmStateChange.message = `Estimado usuario ¿Está seguro que desea cambiar
el estado de las solicitudes seleccionadas, a estado "${estadoTexto}"?`;

            this.modals.confirmStateChange.buttons = [
                {
                    component: "CButton",
                    props: {
                        title: "Aceptar",
                        buttonClass: "DefaultButton",
                        textClass: "DefaultButton--text",
                    },
                    action: () => this.confirmChangeState(),
                },
                {
                    component: "CButton",
                    props: {
                        title: "Cerrar",
                        buttonClass: "DefaultButton",
                        textClass: "DefaultButton--text",
                    },
                    action: () => this.closeModal(),
                },
            ];

            this.showModal("confirmStateChange");
        },
        handlePageChange(page) {
            this.currentPage = page;
        },
        async confirmChangeState() {
            try {
                //1. Tomar datos de la solicitud
                const idState = this.pendingStateChange;
                const idsRequest = this.selectedFromChild.map(item => item.idSolicitud);

                if (idsRequest.length === 0) {
                    console.warn("No hay solicitudes seleccionadas.");
                    return;
                }
                //2. Cambiar de estado en la base de datos
                await changeStateRequest(idsRequest, idState);

                //3. Llenar parametros para notificación por email
                const emailPromises = this.selectedFromChild.map(item => {
                    const payload = {
                        to: item.correoUsuario,
                        socioName: item.nombre_completo,
                        numSolicitud: item.numeroSolicitud,
                        tipoSolicitud: item.descripcionTipoSolicitud,
                        estadoSolicitud: idState === 6 ? "Transacción en Proceso" : "Pagado",
                        isAdminCopy: false
                    };
                    return sendEmailNotification(payload);
                });
                //4. Envío por email
                await Promise.all(emailPromises);

                //5. Actualizar tabla
                await this.fetchRequests();
                this.selectedFromChild = [];
                this.closeModal();

            } catch (error) {
                console.error("Error al cambiar el estado de las solicitudes");
            }
        },
        showModal(modalKey) {
            const modal = { ...this.modals[modalKey], visible: true };
            this.currentModal = modal;
        },
        closeModal() {
            this.currentModal.visible = false;
        },
        downloadSelectedAsExcel() {
            if (this.selectedFromChild.length === 0) {
                console.warn('No hay elementos seleccionados para exportar.');
                return;
            }

            // 1. Convertir datos a formato adecuado
            const dataToExport = this.selectedFromChild.map(item => ({
                "Número de Solicitud": item.numeroSolicitud,
                Socio: item.nombre_completo,
                "Código Socio": item.codigoSocio,
                Cédula: item.cedulaUsuario,
                Ipname: item.ipName,
                "Monto a pagar": item.montoAPagar,
                "Estado solicitud": item.descripcionEstadoSolicitud,
                FechaFinal: item.fechaFinalSolicitud,
                Observación: item.observacionSolicitud
            }));

            // 2. Crear una hoja
            const worksheet = XLSX.utils.json_to_sheet(dataToExport);

            // 3. Crear un libro
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Solicitudes");

            // 4. Descargar el archivo
            XLSX.writeFile(workbook, "Solicitudes_Seleccionadas.xlsx");
        },
        handleInputSearch(event) {
            this.searchText = event.target.value;
        },
        handleSelectedRows(filas) {
            this.selectedFromChild = filas;
        },
        async fetchRequests() {
            try {
                const response = await getRequests();
                this.tableData = response.map(item => {
                    if (!item.fechaFinalSolicitud) return item;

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
                console.error("Error al obtener las solicitudes:", error);
            }
        },
        handleUpdateRequest(id) {
            this.router.push({ path: "/financial/update-request", query: { id } });
        }
    },
    mounted() {
        this.fetchRequests();
    },
    setup() {
        const router = useRouter();
        return { router };
    }
};
