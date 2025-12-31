<template>
    <section class="RequestPage">
        <h3 class="UpdateTable__title">Estado de solicitud</h3>
        <section class="UpdateTable__content">
            <RequestTable :data="tableData" :rowsPerPage="5" @update-request="handleUpdateRequest" />
        </section>
    </section>
</template>
<script src="./RequestPage.script.js"></script>