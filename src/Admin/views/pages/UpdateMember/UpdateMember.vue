<template>
    <section class="UpdateForm">
        <h3 class="UpdateForm__title">Perfil de Usuario</h3>
        <form @submit.prevent="submitForm">
            <section class="UpdateForm__content">
                <div class="UpdateForm__content--inputs">
                    <CInput :id="'name'" :label="'Nombres Socio'" :value="user.names" @input="updateNames" />
                    <CInput :id="'name'" :label="'Apellidos Socio'" :value="user.lastNames" @input="updateLastnames" />
                    <CInput :id="'ci'" :label="'Cédula'" :value="user.ci" @input="updateCi" />
                    <CInput :id="'email'" :label="'Correo'" :type="'email'" :value="user.email" @input="updateEmail" />
                </div>
                <div class="UpdateForm__content--inputs">
                    <CInput :id="'ipname'" :label="'IP Name'" :value="user.ipname" @input="updateIpname" />
                    <CInput :id="'telf'" :label="'Teléfono Fijo'" :value="user.telf" @input="updateTelf" />
                    <CInput :id="'phone'" :label="'Celular'" :value="user.phone" @input="updatePhone" />
                </div>
                <!-- <CInput :id="'date'" :label="'Fecha de Nacimiento'" :type="'date'" /> -->
                <!-- <CInput :id="'country'" :label="'País'" /> -->
                <!-- <CInput :id="'address'" :label="'Dirección'" /> -->
                <!-- <CInput :id="'date'" :label="'Fecha de Afiliación'" :type="'date'" /> -->
            </section>

            <div class="UpdateForm__member-buttons">
                <CButton title="Actualizar" :imgSrc="icon_updateAdmin" :buttonClass="'DefaultButton'"
                    :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text DefaultButton--text-primary'"
                    @click="showModal('alert')" />
                <CButton title="Atrás" :imgSrc="icon_next" :buttonClass="'DefaultButton'"
                    :imgClass="'DefaultButton--img DefaultButton--img_180'"
                    :textClass="'DefaultButton--text DefaultButton--text-primary'"
                    @click="navigateTo('member-table')" />
            </div>

            <CModal v-if="currentModal.visible" :title="currentModal.title" :message="currentModal.message"
                :buttons="currentModal.buttons" :isVisible="currentModal.visible" :imageSrc="currentModal.image"
                @close="closeModal" />
        </form>
      <br/>
    </section>
</template>
<script src="./UpdateMember.script.js"></script>