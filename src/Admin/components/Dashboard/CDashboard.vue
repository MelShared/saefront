<template>
    <div class="Dashboard">
        <section class="Dashboard__option">
            <select class="Dashboard__option--select" v-model="selectedTimeFrame" @change="updateChartData">
                <option value="monthly">Mensual</option>
                <option value="weekly">Semanal</option>
            </select>
        </section>
        <section class="Dashboard__content">
            <BarChart :data="chartData" :options="chartOptions"/>
        </section>
    </div>
</template>
<script src="./CDashboard.script.js"></script>