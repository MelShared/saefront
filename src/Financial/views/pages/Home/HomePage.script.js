import {
  CCard,
  CDashboard,
  CDoughnut,
} from "@/Admin/components/components.admin.js";
import { getCountRequestsMonth, getCountRequestsDay } from "@/api/api.js";

export default {
  name: "HomePage",
  data() {
    return {
      selectedStatus: 'Anticipo Regalías',
      info: {
        3: 0, // Pago Regalías
        4: 0, // Anticipo Regalías
      },
      chartData: {
        datasets: [
          {
            label: "Datos",
            data: [0, 0], // Inicialmente vacío
            backgroundColor: ["#007E95", "#0ED6D6"],
          },
        ],
      },
      numAdvanced: 0,
      numPayment: 0,
      numAdvancedDonut: 0,
      numPaymentDonut: 0,
    };
  },
  components: {
    CCard,
    CDashboard,
    CDoughnut,
  },
  computed: {
    computedNumber() {
      return this.selectedStatus === 'Pago Regalías'
        ? this.info[3]
        : this.info[4];
    },
    computedMessage() {
      return this.selectedStatus === 'Pago Regalías'
        ? 'Solicitudes en Pago'
        : 'Solicitudes en Anticipo';
    },
  },
  methods: {
    async updateChartData() {
      const currentYear = new Date().getFullYear();
      const dataAdvanced = await getCountRequestsMonth(4, 3);
      const dataPayment = await getCountRequestsMonth(3, 3);

      const currentYearDataAdvanced = dataAdvanced.filter(
        (item) => item.year === currentYear
      );
      const currentYearDataPayment = dataPayment.filter(
        (item) => item.year === currentYear
      );
      const countAdvanced = currentYearDataAdvanced.map(
        (item) => item.cantidad_solicitudes
      );
      const countPayment = currentYearDataPayment.map(
        (item) => item.cantidad_solicitudes
      );
      const totalAdvanced = countAdvanced.reduce(
        (acc, current) => acc + current,
        0
      );
      const totalPayment = countPayment.reduce(
        (acc, current) => acc + current,
        0
      );

      // Actualizar los datos del gráfico
      this.chartData.datasets[0].data = [totalAdvanced, totalPayment];
      this.numAdvancedDonut = totalAdvanced;
      this.numPaymentDonut = totalPayment;
      // Opción 2: Actualizar chartData con Object.assign para que Vue detecte los cambios
      this.chartData = Object.assign({}, this.chartData, {
        datasets: [
          {
            ...this.chartData.datasets[0],
            data: [totalAdvanced, totalPayment],
          },
        ],
      });
    },
    onStatusChange(newStatus) {
      this.selectedStatus = newStatus;
    },
    async fetchData() {
      const currentYear = new Date().getFullYear();
      const dataAdvanced = await getCountRequestsMonth(4, 6);
      const dataPayment = await getCountRequestsMonth(3, 6);
      const currentYearDataAdvanced = dataAdvanced.filter(
        (item) => item.year === currentYear
      );
      const currentYearDataPayment = dataPayment.filter(
        (item) => item.year === currentYear
      );
      const countAdvanced = currentYearDataAdvanced.map(
        (item) => item.cantidad_solicitudes
      );
      const countPayment = currentYearDataPayment.map(
        (item) => item.cantidad_solicitudes
      );
      this.numAdvanced = countAdvanced[0] || 0;
      this.numPayment = countPayment[0] || 0;
    },
    async fetchRequestDay() {
     const data = await getCountRequestsDay();
      
     data.forEach(item => {
      this.info[item.fkIdTipoSolicitud] = item.cantidad_solicitudes;
     });
    },
  },
  mounted() {
    this.fetchData();
    this.fetchRequestDay();
    this.updateChartData();
  },
};
