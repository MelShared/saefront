<template>
  <section class="Home">
    <h1 class="Home__title">Bienvenido al Sistema de Asistencia Económica</h1>
    <section class="Home__info">
      <section class="Home__info--cards">
        <CCard
          title="Anticipo Regalías"
          :number="numAdvanced"
          status="Transacción en proceso"
          :isSelect="false"
        />
        <CCard
          title="Solicitud Pago Regalías"
          :number="numPayment"
          status="Transacción en proceso"
          :isSelect="false"
        />
        <CCard
          title="Solicitudes Diarias"
          :number="computedNumber"
          status="selectedStatus"
          :options="['Anticipo Regalías', 'Pago Regalías']"
          :message="computedMessage"
          :isSelect="true"
          @update:status="onStatusChange"
        />
      </section>
      <section class="Home__info--dashboard">
        <CDashboard />
        <CDoughnut
        :title="'Solicitudes Atendidas Aprobadas'"
          :numAdvanced="numAdvancedDonut"
          :numPayment="numPaymentDonut"
          :chartData="chartData"
        />
      </section>
    </section>
  </section>
</template>
<script src="./HomePage.script.js"></script>
