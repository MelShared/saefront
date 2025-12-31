<template>
    <section class="UpdateForm">
        <h3 class="UpdateForm__title">Actualización de Datos</h3>
        <section class="UpdateForm__content">
            <div class="UpdateForm__content--inputs">
                <CInput :id="'first_name'" :label="'Primer Nombre'" :value="user.firstname" />
                <CInput :id="'middle_name'" :label="'Segundo Nombre'" :value="user.middlename" />
                <CInput :id="'lastName'" :label="'Primer Apellido'" :value="user.lastname" />
                <CInput :id="'mother_lastName'" :label="'Segundo Apellido'" :value="user.lastname2" />
            </div>
            <div class="UpdateForm__content--inputs">
                <CSelect :id="'rol'" :options="roles" :label="'Rol'" :value="selectedRol" @change="updateSelectRol" />
                <CInput :id="'ci'" :label="'Cédula'" :value="user.ci" />
                <CInput :id="'email'" :label="'Correo'" :value="user.email" />
            </div>
        </section>
        <CButton title="Actualizar" :imgSrc="icon_updateAdmin" :buttonClass="'DefaultButton'"
            :imgClass="'DefaultButton--img'" :textClass="'DefaultButton--text DefaultButton--text-primary'"
            @click="navigateTo('home')" />
        <br />
    </section>
</template>
<script src="./UpdateForm.script.js"></script>