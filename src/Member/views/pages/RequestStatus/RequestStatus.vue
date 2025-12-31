<template>
    <section class="PaymentApplication">
        <section class="PaymentOptions__section">
            <h2 class="PaymentOptions__section--h2">SOLICITUDES</h2>
        </section>
        <section class="PaymentApplication__section--right"
            style="display: flex; justify-content: space-between; align-items: center;">
            <CInput :id="'search'" :icon="icon_search" />
            <div class="PaymentApplication__section--dropdown">
                <label for="rowsPerPage" style="margin-right: 0.5rem;">Mostrar:</label>
                <select id="rowsPerPage" v-model="rowsPerPage" @change="onRowsPerPageChange">
                    <option :value="5">5</option>
                    <option :value="10">10</option>
                    <option :value="20">20</option>
                    <option :value="50">50</option>
                </select>
            </div>
        </section>
        <section class="PaymentApplication__section">
            <CTable :data="tableData" :rowsPerPage="rowsPerPage" />
        </section>
        <section class="PaymentApplication__section--exit">
            <CButton title="Salir" :imgSrc="icon_exit" :buttonClass="'DefaultButton'" :imgClass="'DefaultButton--img'"
                :textClass="'DefaultButton--text'" @click="() => navigateTo('home')" />
        </section>
    </section>
</template>
<script src="./RequestStatus.script.js"></script>