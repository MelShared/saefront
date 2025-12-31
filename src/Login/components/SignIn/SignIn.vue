<template>
    <section class="SignIn">
        <h2 class="SignIn-h2">Iniciar Sesión</h2>
        <section class="SignIn__form">
            <CInput id="member" label="Cédula" @input="updateCi" />
            <CInput id="password" label="Contraseña" type="password" @input="updatePassword" />
        </section>
        <CButton title="Iniciar Sesión" :buttonClass="'NormalButton'" @click="signIn" />
    </section>
</template>
<script src="./SignIn.script.js"></script>