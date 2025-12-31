<template>
    <section class="RequestForm">
        <CInput :id="'applicationN'" v-model="localNumRequest" :label="'Número de Solicitud'" :value="request.num"
            :disabled="true" />
        <CInput :id="'member'" :label="'Nombre de socio'" :value="user.name" :disabled="true" />
        <CInput :id="'date'" :label="'Fecha'" :type="'datetime-local'" :value="currentDateTime" :disabled="true" />
        <CInput :id="'CI'" :label="'Cédula'" :value="user.ci" :disabled="true" />
        <CInput :id="'application'" :label="'Solicitud'" :value="request.type" :disabled="true" />
    </section>
</template>
<script src="./RequestForm.script.js"></script>