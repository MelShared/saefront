<template>
    <section class="RoyaltiesDashBoard">
        <div class="RoyaltiesDashBoard__filters">
            <!-- Filtro de Tipo de Solicitud -->
            <select class="Dashboard__option" v-model="selectedType" @change="updateChartData">
                <option value="4">Anticipo de Regalías</option>
                <option value="3">Pago de Regalías</option>
            </select>

            <!-- Filtro de Estado -->
            <select class="Dashboard__option" v-model="selectedStatus" @change="updateChartData">
                <option value="all">Todos</option>
                <option value="rechazado">Rechazado</option>
                <option value="aprobado">Aprobado</option>
                <option value="en_tramite">En Trámite</option>
            </select>

            <!-- Filtro de Fecha -->
            <select class="Dashboard__option" v-model="selectedDateRange" @change="updateChartData">
                <option value="anual">Anual</option>
                <option value="mensual">Mensual</option>
                <option value="semanal">Semanal</option>
                <option value="diario">Diario</option>
            </select>
        </div>

        <!-- Gráfico de Barras -->
        <div class="RoyaltiesDashBoard__chart">
            <Bar class="RoyaltiesDashBoard__chart--bar" :data="chartData" :options="chartOptions" />
        </div>
    </section>
</template>
<script src="./CRoyaltiesDashboard.script.js"></script>