<template>
    <section class="UpdateForm">
        <h3 class="UpdateForm__title">Detalle de solicitud</h3>
        <section class="UpdateForm__content">
            <div class="UpdateForm__content--inputs">
                <CInput :id="'numRequest'" :label="'Número de solicitud'" :value="request.num_request"
                    :disabled="true" />
                <CInput :id="'name'" :label="'Nombre de socio'" :value="request.name" :disabled="true" />
                <CInput :id="'ci'" :label="'Cédula'" :value="request.ci" :disabled="true" />
                <CInput :id="'datetime'" :label="'Fecha'" :type="'datetime-local'" :value="request.date"
                    :disabled="true" />
                <CInput :id="'topic'" :label="'Asunto'" :value="request.topic" :disabled="true" />
                <CSelect :id="'status'" :options="status" :label="'Estado'" :value="selectedStatus"
                    @change="updateSelectStatus" />
                <CInput :id="'observation'" :label="'Observación'" :value="request.observation" />
            </div>
            <div class="UpdateForm__content--inputs">
                <CInput :id="'memberCode'" :label="'Código Socio'" :value="request.memberCode" :disabled="true" />
                <CInput :id="'ipname'" :label="'IP Name'" :value="request.ipname" :disabled="true" />
                <CInput :id="'bank'" :label="'Institución Financiera'" :value="request.bank" :disabled="true" />
                <CInput :id="'account'" :label="'Tipo de cuenta'" :value="request.account" :disabled="true" />
                <CInput :id="'numAccount'" :label="'Número de Cuenta'" :value="request.numAccount" :disabled="true" />
                <div class="UpdateForm__content--buttons">
                    <CButton title="Visualizar Documento" :imgSrc="icon_see_document" :buttonClass="'BigButton'"
                        :imgClass="'BigButton-img'" :textClass="'BigButton-text'" @click="showModal()" />
                    <CButton title="Actualizar" :imgSrc="icon_updateAdmin" :buttonClass="'DefaultButton'"
                        :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text DefaultButton--text-primary'"
                        @click="sendUpdateRequest(id, selectedStatus, request.observation)" />
                </div>
            </div>
            <button v-if="isModalVisible" class="UpdateForm__modal-close" @click="closeModal" aria-label="Cerrar">
                &times;
            </button>
            <CModal :isVisible="isModalVisible" :buttons="buttons" @close="closeModal" modalClass="CModal--large">
                <section class="UpdateForm__files">
                    <div class="UpdateForm__files--header">
                        <div class="UpdateForm__files--header UpdateForm__files--header-row">
                            <img class="UpdateForm__files--img" :src="icon_document" alt="documents">
                            <p class="UpdateForm__files--text">Documentos</p>
                        </div>
                        <!-- <button></button> -->
                    </div>
                    <div class="UpdateForm__files--buttons">
                        <CButton title="Factura" :buttonClass="'FileButton'" :textClass="'FileButton--text'"
                            @click="selectPdf(files.facturaSolicitud)" />
                        <CButton title="RUC" :buttonClass="'FileButton'" :textClass="'FileButton--text'"
                            @click="selectPdf(files.docuemntoRucUsuario)" />
                        <CButton title="Cédula" :buttonClass="'FileButton'" :textClass="'FileButton--text'"
                            @click="selectPdf(files.documentoCedulaPersonal)" />
                        <CButton title="Certificado Bancario" :buttonClass="'FileButton'"
                            :textClass="'FileButton--text'" @click="selectPdf(files.documentoBancoPersonal)" />
                    </div>
                    <!-- Visualización del archivo PDF seleccionado -->
                    <CViewer v-if="selectedPdfUrl" :pdfUrl="selectedPdfUrl" />
                </section>
            </CModal>
        </section>
    </section>
</template>
<script src="./UpdateRequest.script.js"></script>