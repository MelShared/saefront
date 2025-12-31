<template>
    <section class="UpdateTable">
        <h3 class="UpdateTable__title">Modificación de datos</h3>
        <section class="UpdateTable__content">
            <AdminTable :data="tableData" :rowsPerPage="5" @update-item="handleUpdateItem" />
        </section>
    </section>
</template>
<script src="./UpdateTable.script.js"></script>