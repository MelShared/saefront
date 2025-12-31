import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { getCountRequestsMonth, getCountRequestsWeek } from "@/api/api.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

export default {
  components: {
    BarChart: Bar,
  },
  data() {
    return {
      selectedTimeFrame: "monthly", // valor por defecto
      chartData: {
        labels: [],
        datasets: [
          {
            label: "Anticipo de Regalías",
            data: [],
            backgroundColor: "#007E95",
          },
          {
            label: "Pago de Regalías",
            data: [],
            backgroundColor: "#0ED6D6",
          },
        ],
      },
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
          },
        },
        plugins: {
          legend: {
            display: true,
            position: "top",
            align: "end",
            labels: {
              usePointStyle: true,
              pointStyle: "circle",
            },
          },
        },
      },
    };
  },
  methods: {
    async fetchData() {
      if (this.selectedTimeFrame === "monthly") {
        const labels = [
          "Ene", "Feb", "Mar", "Abr", "May", "Jun",
          "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
        ];

        const currentYear = new Date().getFullYear();
        const dataAdvanced = await getCountRequestsMonth(4, 4);
        const dataPayment = await getCountRequestsMonth(3, 4);

        const countAdvanced = Array(12).fill(0);
        const countPayment = Array(12).fill(0);

        dataAdvanced
          .filter((item) => item.year === currentYear)
          .forEach((item) => {
            countAdvanced[item.month - 1] = item.cantidad_solicitudes;
          });

        dataPayment
          .filter((item) => item.year === currentYear)
          .forEach((item) => {
            countPayment[item.month - 1] = item.cantidad_solicitudes;
          });

        this.chartData = {
          labels,
          datasets: [
            {
              label: "Anticipo de Regalías",
              backgroundColor: "#007E95",
              data: countAdvanced,
            },
            {
              label: "Pago de Regalías",
              backgroundColor: "#0ED6D6",
              data: countPayment,
            },
          ],
        };

      } else if (this.selectedTimeFrame === "weekly") {
        const labels = ["Lun", "Mar", "Mié", "Jue", "Vie"];

        const dataAdvanced = await getCountRequestsWeek(4, 4);
        const dataPayment = await getCountRequestsWeek(3, 4);
        
        const processWeeklyData = (rawData) => {
          const dayMap = {
            Lun: 0,
            Mar: 0,
            Mié: 0,
            Jue: 0,
            Vie: 0,
          };

          rawData.forEach((item) => {
            if (dayMap[item.dia_semana] !== undefined) {
              dayMap[item.dia_semana] = item.total_solicitudes;
            }
          });

          return labels.map((day) => dayMap[day]);
        };

        const countAdvanced = processWeeklyData(dataAdvanced);
        const countPayment = processWeeklyData(dataPayment);

        this.chartData = {
          labels,
          datasets: [
            {
              label: "Anticipo de Regalías",
              backgroundColor: "#007E95",
              data: countAdvanced,
            },
            {
              label: "Pago de Regalías",
              backgroundColor: "#0ED6D6",
              data: countPayment,
            },
          ],
        };
      }
    },
  },
  watch: {
    selectedTimeFrame() {
      this.fetchData(); // Actualiza al cambiar el selector
    },
  },
  created() {
    this.fetchData(); // Carga inicial de datos
  },
};
