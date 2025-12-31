<template>
    <section class="BankForm">
        <h3 class="PaymentForm__form--h3">
            Cuenta Bancaria Registrada
        </h3>
        <CInput :id="'bank'" :label="'Institucion Financiera'" :value="bank.name" :disabled="true"></CInput>
        <CInput :id="'account'" :label="'Tipo de Cuenta'" :value="bank.account" :disabled="true" />
        <CInput :id="'accountN'" :label="'N° de Cuenta'" :value="bank.account_num" :disabled="true" />
    </section>
</template>
<script src="./BankForm.script.js"></script>