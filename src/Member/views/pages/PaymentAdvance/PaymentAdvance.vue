<template>
    <section class="PaymentForm">
        <section class="PaymentOptions__section">
            <h2 class="PaymentOptions__section--h2">ANTICIPO DE REGALÍAS</h2>
        </section>
        <section class="PaymentForm__section">
            <form action="" class="PaymentForm__form">
                <section class="PaymentForm__form--data">
                    <RequestForm model_type="4"/>
                    <CInput :id="'totalAmount'" :label="'Monto Total de Anticipo'" :value="'$ ' + amount"
                        :disabled="true" :inputClass="'CInput-input--green'" />
                </section>
                <section class="PaymentForm__form--data">
                    <BankForm />
                    <section class="PaymentForm__form--actions">
                        <span class="PaymentForm__form--span">
                            * Por favor verifique que su cuenta bancaria sea la correcta
                        </span>
                        <section class="PaymentForm__form--buttons">
                            <CButton title="Enviar" :imgSrc="icon_next" :buttonClass="'DefaultButton'"
                                :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text'"
                                @click="showModal('alert')" />
                            <CButton title="Cancelar" :imgSrc="icon_cancel" :buttonClass="'DefaultButton'"
                                :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text'"
                                @click="navigateTo('home')" />
                            <CModal v-if="currentModal.visible" :title="currentModal.title"
                                :message="currentModal.message" :buttons="currentModal.buttons"
                                :isVisible="currentModal.visible" :imageSrc="currentModal.image" @close="closeModal" />
                        </section>
                    </section>
                </section>
            </form>
        </section>
    </section>
</template>
<script src="./PaymentAdvance.script.js"></script>
