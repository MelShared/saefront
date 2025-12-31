import {
    CButton,
    CInput,
    CModal,
    CSelect,
    CUploader,
} from "@/shared/shared.js";
import { icon_next, icon_exit, icon_success } from "@/assets/assets";
import { goToRoute } from "@/utils/utils.js";
import { getUserBank, getBanks, putUser, uploadFile } from "@/api/api.js";
import { mapGetters } from "vuex";

export default {
    name: "UpdatePage",
    data() {
        return {
            icon_next,
            icon_exit,
            icon_success,
            selectBankOptions: [],
            selectedBankIndex: 0,
            selectedAccountIndex: 0,
            bank: {
                name: "SIN BANCO",
                account: "INEXISTENTE",
                account_num: "0",
            },
            accountOptions: [{ text: "Corriente" }, { text: "Ahorros" }],
            selectedBank: "",
            selectedAccount: "",
            currentModal: {
                visible: false,
                title: "",
                message: "",
                image: "",
                buttons: [],
            },
            modals: {
                success: {
                    title: "¡Listo!",
                    image: icon_success,
                    message: "Tus datos se han guardado exitosamente",
                    buttons: [
                        {
                            component: "CButton",
                            props: {
                                title: "Aceptar",
                                buttonClass: "DefaultButton",
                                textClass: "DefaultButton--text",
                            },
                            action: this.closeModal,
                        },
                    ],
                },
                alert: {
                    message:
                        "¿Estás seguro de que deseas guardar los cambios realizados?",
                    buttons: [
                        {
                            component: "CButton",
                            props: {
                                title: "Aceptar",
                                buttonClass: "DefaultButton",
                                textClass: "DefaultButton--text",
                            },
                            action: this.submitForm,
                        },
                        {
                            component: "CButton",
                            props: {
                                title: "Cancelar",
                                buttonClass: "DefaultButton",
                                textClass: "DefaultButton--text",
                            },
                            action: this.closeModal,
                        },
                    ],
                },
            },
            uploader: {
                title: "Subir archivo",
                buttons: [
                    {
                        component: "CButton",
                        props: {
                            title: "Aceptar",
                            buttonClass: "DefaultButton",
                            textClass: "DefaultButton--text",
                        },
                        action: this.acceptFile.bind(this),
                    },
                    {
                        component: "CButton",
                        props: {
                            title: "Cancelar",
                            buttonClass: "DefaultButton",
                            textClass: "DefaultButton--text",
                        },
                        action: this.closeModal.bind(this),
                    },
                ],
            },
            isModalVisibleIdCard: false,
            isModalVisibleBankCertificate: false,
            isModalVisibleRuc: false,
            isModalVisibleProxyCertificate: false,
            fileToUpload: null,
            newFileNameIdCard: "",
            newFileNameBankCertificate: "",
            newFileNameRuc: "",
            newFileNameProxyCertificate: "",
        };
    },
    components: {
        CButton,
        CInput,
        CModal,
        CSelect,
        CUploader,
    },
    computed: {
        ...mapGetters(["getUserStore"]),
        user() {
            return this.getUserStore;
        },
    },
    methods: {
        async acceptFile() {
            try {
                if (this.fileToUpload) {
                    const response = await uploadFile(this.fileToUpload);
                    if (this.isModalVisibleIdCard) {
                        this.newFileNameIdCard = response.fileName;
                    } else if (this.isModalVisibleBankCertificate) {
                        this.newFileNameBankCertificate = response.fileName;
                    } else if (this.isModalVisibleRuc) {
                        this.newFileNameRuc = response.fileName;
                    } else if (this.isModalVisibleProxyCertificate) {
                        this.newFileNameProxyCertificate = response.fileName;
                    }
                    this.openSuccessModal();
                } else {
                    alert("No se ha cargado ningún archivo.");
                }
            } catch (error) {
                console.error("Error al subir el archivo:", error);
            }
            this.closeModal();
        },
        handleFileAccepted(file, fileType) {
            if (!file) {
                console.error("Archivo no proporcionado.");
                return;
            }
            this.fileToUpload = file;
            if (fileType === "idCard") {
                this.newFileNameIdCard = file.name;
            } else if (fileType === "bankCertificate") {
                this.newFileNameBankCertificate = file.name;
            } else if (fileType === "ruc") {
                this.newFileNameRuc = file.name;
            } else if (fileType === "proxyCertificate") {
                this.newFileNameProxyCertificate = file.name;
            }
        },
        async fetchUserBank(memberCode) {
            try {
                const response = await getUserBank(memberCode);
                const dataUserBank = response[0];
                this.bank = {
                    name: dataUserBank.nombreBanco,
                    account: dataUserBank.tipoCuentaBanco,
                    account_num: dataUserBank.numeroCuenta,
                    bank_index: dataUserBank.fkIdBanco,
                    account_index: dataUserBank.fkIdTipoCuentaBanco,
                };
                this.selectedBank = this.bank.name;
                this.selectedAccount = this.bank.account;
                this.selectedBankIndex = this.bank.bank_index;
                this.selectedAccountIndex = this.bank.account_index;
            } catch (error) {
                console.error("Error al obtener datos bancarios:", error);
            }
        },
        async fetchBanks() {
            try {
                const response = await getBanks();
                this.selectBankOptions = response.map((bank) => ({
                    text: bank.nombreBanco,
                }));
            } catch (error) {
                console.error("Error al obtener datos bancarios:", error);
            }
        },
        async submitForm() {
            const formData = {
                selectedBankIndex: this.selectedBankIndex,
                selectedAccountIndex: this.selectedAccountIndex,
                accountNumber: this.bank.account_num,
                email: this.user.email,
                phone: this.user.phone,
                telf: this.user.telf,
                docUser: this.newFileNameIdCard,
                docBank: this.newFileNameBankCertificate,
                docRuc: this.newFileNameRuc,
                docProxyCertificate: this.newFileNameProxyCertificate,
            };
            try {
                await putUser(
                    this.getUserStore.memberCode,
                    formData.selectedBankIndex,
                    formData.selectedAccountIndex,
                    formData.accountNumber,
                    formData.email,
                    formData.phone,
                    formData.telf,
                    formData.docUser,
                    formData.docBank,
                    formData.docRuc,
                    formData.docProxyCertificate
                );
                this.showModal("success");
            } catch (error) {
                console.error("Error al enviar el formulario:", error);
            }
        },
        openModal(modalType) {
            this.isModalVisibleIdCard = false;
            this.isModalVisibleBankCertificate = false;
            this.isModalVisibleRuc = false;
            this.isModalVisibleProxyCertificate = false;

            if (modalType === "idCard") {
                this.isModalVisibleIdCard = true;
            } else if (modalType === "bankCertificate") {
                this.isModalVisibleBankCertificate = true;
            } else if (modalType === "ruc") {
                this.isModalVisibleRuc = true;
            } else if (modalType === "proxyCertificate") {
                this.isModalVisibleProxyCertificate = true;
            }
        },
        showModal(modalKey) {
            const modal = { ...this.modals[modalKey], visible: true };
            this.currentModal = modal;
        },
        closeModal() {
            this.currentModal.visible = false;
            this.isModalVisibleIdCard = false;
            this.isModalVisibleBankCertificate = false;
            this.isModalVisibleRuc = false;
            this.isModalVisibleProxyCertificate = false;
        },
        openSuccessModal() {
            this.closeModal();
            this.showModal("success");
        },
        navigateTo(route) {
            goToRoute(this.$router, route);
        },
        updateSelectedBank(event) {
            this.selectedBankIndex = event.target.selectedIndex + 1;
            this.selectedBank = event.target.value;
        },
        updateSelectedAccount(event) {
            this.selectedAccountIndex = event.target.selectedIndex + 1;
            this.selectedAccount = event.target.value;
        },
        updateAccountNumber(event) {
            this.bank.account_num = event.target.value;
        },
        updateEmail(event) {
            this.user.email = event.target.value;
        },
        updatePhone(event) {
            this.user.phone = event.target.value;
        },
        updateTelf(event) {
            this.user.telf = event.target.value;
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
            this.fetchBanks();
        }
    },
};
