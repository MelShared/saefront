<template>
    <section class="PaymentForm">
        <section class="PaymentOptions__section">
            <h2 class="PaymentOptions__section--h2">PAGO DE RAGALÍAS</h2>
        </section>
        <section class="PaymentForm__section">
            <section class="PaymentForm__form--back">
                <img :src="icon_arrow" loading="lazy" alt="back" class="PaymentForm__form--back"
                    @click="navigateTo('home')">
            </section>
            <form action="" class="PaymentForm__form">
                <section class="PaymentForm__form--data">
                    <RequestForm model_type="3" @updateFormData="handleFormDataUpdate" />
                </section>
                <section class="PaymentForm__form--data">
                    <BankForm />
                    <section class="PaymentForm__form--actions">
                        <span class="PaymentForm__form--span">
                            * Por favor verifique que su cuenta bancaria sea la correcta
                        </span>
                        <CButton title="Cargar Factura" :imgSrc="icon_doc" :buttonClass="'DefaultButton'"
                            :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text'" @click="openModal" />
                    </section>
                </section>
            </form>
        </section>
        <CModal :isVisible="isModalVisible" :title="uploader.title" :buttons="uploader.buttons" @close="closeModal">
            <CUploader fileType="PDF" :savedFileName="`${this.formData.numRequest}`"
                @file-uploaded="handleFileAccepted" />
        </CModal>
        <CModal v-if="currentModal.visible" :title="currentModal.title" :message="currentModal.message"
            :buttons="currentModal.buttons" :isVisible="currentModal.visible" :imageSrc="currentModal.image"
            @close="closeModal" />
    </section>
</template>
<script src="./RoyaltyPayment.script.js"></script>