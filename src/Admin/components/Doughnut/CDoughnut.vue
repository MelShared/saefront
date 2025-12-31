<template>
  <section class="CircularDashboard">
    <h3 class="CircularDashboard__title">{{ title }}</h3>

    <section class="CircularDashboard__details">
      <DoughnutChart :data="chartData" :options="chartOptions" />
    </section>

    <section class="CircularDashboard__details-items">
      <section class="CircularDashboard__details-item">
        <span class="CircularDashboard__details-value advanced">{{
          numAdvanced
        }}</span>
        <p class="CircularDashboard__details-label">Anticipo de Regalías</p>
      </section>
      <section class="CircularDashboard__details-item">
        <span class="CircularDashboard__details-value payment">{{
          numPayment
        }}</span>
        <p class="CircularDashboard__details-label">Pago de Regalías</p>
      </section>
    </section>
  </section>
</template>
<script src="./CDoughnut.script.js"></script>
