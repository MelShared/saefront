<template>
    <section class="UpdateTable">
        <h3 class="UpdateTable__title">Módulo Socios</h3>
        <section class="UpdateTable__content">
            <MemberTable :data="tableData" :rowsPerPage="10" @update-item="handleUpdateMember" />
        </section>
    </section>
</template>
<script src="./MemberPage.script.js"></script>