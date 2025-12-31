<template>
    <section class="PaymentOptions">
        <section class="PaymentOptions__section">
            <h2 class="PaymentOptions__section--h2">SISTEMA DE ASISTENCIA ECONÓMICA</h2>
            <span class="PaymentOptions__section--span">ELIJA UNA DE LAS SIGUIENTES OPCIONES</span>
        </section>
        <section class="PaymentOptions__options">
            <CButton title="Pago de Regalías" :imgSrc="icon_royalty_payment" :buttonClass="'Button'"
                @click="navigateTo('payment')" />
            <CButton title="Anticipo de Regalías" :imgSrc="icon_advance_royalties" :buttonClass="'Button'"
                @click="checkAdvanceAccess(user.email, 3)" />
            <CButton title="Estado Solicitud" :imgSrc="icon_request_status" :buttonClass="'Button'"
                @click="navigateTo('status')" />
            <CButton title="Modificar Datos" :imgSrc="icon_update" :buttonClass="'Button'"
                @click="navigateTo('update')" />
        </section>
        <CModal v-if="currentModal.visible" :title="currentModal.title" :message="currentModal.message"
            :buttons="currentModal.buttons" :isVisible="currentModal.visible" :imageSrc="currentModal.image"
            @close="closeModal" />
    </section>
</template>
<script src="./HomePage.js"></script>