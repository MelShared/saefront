<template>
    <section class="PaymentForm">
        <section class="PaymentOptions__section">
            <h2 class="PaymentOptions__section--h2">MODIFICACIÓN DE DATOS</h2>
        </section>
        <section class="PaymentForm__section">
            <form @submit.prevent="submitForm" class="PaymentForm__form">
                <section class="PaymentForm__form--data">
                    <h3 class="PaymentForm__form--h3">
                        Información Bancaria Cuenta Personal
                    </h3>
                    <CSelect :id="'bank'" :options="selectBankOptions" :label="'Institucion Financiera'"
                        :value="selectedBank" @change="updateSelectedBank" />
                    <CSelect :id="'account'" :label="'Tipo de Cuenta'" :options="accountOptions"
                        :value="selectedAccount" @change="updateSelectedAccount" />
                    <CInput :id="'accountN'" :label="'N° de Cuenta'" :value="bank.account_num"
                        @input="updateAccountNumber" />
                    <section class="PaymentForm__form--actions">
                        <CButton title="Subir cédula" :buttonClass="'NormalButton'" @click="openModal('idCard')" />
                        <CButton title="Subir Certificado Bancario" :buttonClass="'NormalButton'"
                            @click="openModal('bankCertificate')" />
                        <CButton title="Subir RUC" :buttonClass="'NormalButton'" @click="openModal('ruc')" />
                        <CButton title="Subir Certificado de Apoderado" :buttonClass="'NormalButton'"
                            @click="openModal('proxyCertificate')" />
                        <span class="PaymentForm__form--span">
                            *Adjuntar documentos en formato jpg, jpeg,
                            png Max. 10Mb o PDF Max. 2Mb y verifique que
                            su cuenta bancaria sea la correcta
                        </span>
                    </section>
                </section>
                <section class="PaymentForm__form--data">
                    <h3 class="PaymentForm__form--h3">
                        Información Contacto
                    </h3>
                    <CInput :id="'email'" :label="'Su email es'" :value="user.email" :type="'email'"
                        @input="updateEmail" />
                    <CInput :id="'phone'" :label="'Celular'" :value="user.phone" @input="updatePhone" />
                    <CInput :id="'telf'" :label="'Convencional'" :value="user.telf" @input="updateTelf" />
                    <section class="PaymentForm__form--actions">
                        <section class="PaymentForm__form--buttons">
                            <CButton title="Siguiente" :imgSrc="icon_next" :buttonClass="'DefaultButton'"
                                :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text'"
                                @click="showModal('alert')" />
                            <CButton title="Salir" :imgSrc="icon_exit" :buttonClass="'DefaultButton'"
                                :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text'"
                                @click="() => navigateTo('home')" />
                        </section>
                    </section>
                </section>
                <!-- Modales para subir archivos -->
                <CModal :isVisible="isModalVisibleIdCard" :title="uploader.title" :buttons="uploader.buttons"
                    @close="closeModal">
                    <CUploader :fileType="'PDF'" dropText="Para cargar su cédula, por favor arrástrela y suéltela en el área designada a continuación,
                    o haga clic en seleccionar archivo para buscarlo en su dispositivo."
                        :savedFileName="`DocCedula-${user.ci}`"
                        @file-uploaded="(file) => handleFileAccepted(file, 'idCard')" />
                </CModal>
                <CModal :isVisible="isModalVisibleBankCertificate" :title="uploader.title" :buttons="uploader.buttons"
                    @close="closeModal">
                    <CUploader :fileType="'PDF'" dropText="Para cargar su certificado bancario, por favor arrástrela y suéltela en el área designada a continuación,
                    o haga clic en seleccionar archivo para buscarlo en su dispositivo."
                        :savedFileName="`DocBancario-${user.ci}`"
                        @file-uploaded="(file) => handleFileAccepted(file, 'bankCertificate')" />
                </CModal>
                <CModal :isVisible="isModalVisibleRuc" :title="uploader.title" :buttons="uploader.buttons"
                    @close="closeModal">
                    <CUploader :fileType="'PDF'" dropText="Para cargar su RUC, por favor arrástrela y suéltela en el área designada a continuación, 
                    o haga clic en seleccionar archivo para buscarlo en su dispositivo."
                        :savedFileName="`DocRuc-${user.ci}`"
                        @file-uploaded="(file) => handleFileAccepted(file, 'ruc')" />
                </CModal>
                <CModal :isVisible="isModalVisibleProxyCertificate" :title="uploader.title" :buttons="uploader.buttons"
                    @close="closeModal">
                    <CUploader :fileType="'PDF'" dropText="Para cargar su certificado de apoderado, por favor arrástrelo y suéltelo en el área designada a continuación,
                    o haga clic en seleccionar archivo para buscarlo en su dispositivo."
                        :savedFileName="`DocApoderado-${user.ci}`"
                        @file-uploaded="(file) => handleFileAccepted(file, 'proxyCertificate')" />
                </CModal>
                <!-- Modal de confirmación -->
                <CModal v-if="currentModal.visible" :title="currentModal.title" :message="currentModal.message"
                    :buttons="currentModal.buttons" :isVisible="currentModal.visible" :imageSrc="currentModal.image"
                    @close="closeModal" />
            </form>
        </section>
    </section>
</template>
<script src="./UpdatePage.script.js"></script>