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

// Registrar componentes de Chart.js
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
    Bar,
  },
  data() {
    return {
      selectedType: "3", // Filtro de tipo seleccionado
      selectedStatus: "all", // Filtro de estado seleccionado
      selectedDateRange: "anual", // Por defecto, el rango de fechas es anual
      chartData: {
        labels: [], // Etiquetas que se mostrarán en el gráfico (meses, días, semanas)
        datasets: [], // Conjuntos de datos del gráfico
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
            ticks: {
              stepSize: 1,
            },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: "top",
          },
        },
      },
    };
  },
  methods: {
    async updateChartData() {
      // Obtener y actualizar los datos del gráfico
      const data = await this.fetchFilteredData();
      this.chartData = {
        labels: data.labels,
        datasets: data.datasets,
      };
    },
    async fetchFilteredData() {
      // Obtener etiquetas y conjuntos de datos según los filtros seleccionados
      const labels = this.getLabelsByDateRange();
      const datasets = await this.getDatasetsByFilters();

      return {
        labels,
        datasets,
      };
    },
    getLabelsByDateRange() {
      const today = new Date();

      if (this.selectedDateRange === "anual") {
        return [
          "Ene",
          "Feb",
          "Mar",
          "Abr",
          "May",
          "Jun",
          "Jul",
          "Ago",
          "Sep",
          "Oct",
          "Nov",
          "Dic",
        ];
      } else if (this.selectedDateRange === "mensual") {
        const currentMonthName = today.toLocaleDateString("es-ES", {
          month: "long",
        });
        return [
          currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1),
        ]; // Capitaliza la primera letra
      } else if (this.selectedDateRange === "semanal") {
        return ["Lun", "Mar", "Mié", "Jue", "Vie"];
      } else if (this.selectedDateRange === "diario") {
        const dayName = today.toLocaleDateString("es-ES", { weekday: "long" });
        return [dayName];
      }

      return [];
    },
    async getDatasetsByFilters() {
      const datasets = [];

      if (
        this.selectedStatus === "rechazado" ||
        this.selectedStatus === "all"
      ) {
        datasets.push({
          label: "Rechazado",
          backgroundColor: "#FF6B6B",
          data: await this.generateDataByState(5),
        });
      }

      if (this.selectedStatus === "aprobado" || this.selectedStatus === "all") {
        datasets.push({
          label: "Aprobado",
          backgroundColor: "#4CAF50",
          data: await this.generateDataByState(4),
        });
      }

      if (
        this.selectedStatus === "en_tramite" ||
        this.selectedStatus === "all"
      ) {
        datasets.push({
          label: "En Trámite",
          backgroundColor: "#FFD700",
          data: await this.generateDataByState(1),
        });
      }

      return datasets;
    },
    async generateDataByState(state) {
      // Función para obtener los datos de solicitudes según el estado y el rango de fechas seleccionado
      if (this.selectedDateRange === "anual") {
        const currentYear = new Date().getFullYear();

        // Obtener datos del servidor por estado y año
        const data = await getCountRequestsMonth((this.selectedType === "all") ? 3 : this.selectedType, state);
        const currentYearData = data.filter((item) => item.year === currentYear);

        // Inicializar un array de 12 ceros para los 12 meses
        const monthlyData = Array(12).fill(0);

        // Llenar las posiciones correctas basadas en el mes (1-12 → 0-11)
        currentYearData.forEach((item) => {
         monthlyData[item.month - 1] = item.cantidad_solicitudes;
        });

        return monthlyData;
      } else if (this.selectedDateRange === "mensual") {
        const today = new Date();
        const currentMonth = today.getMonth() + 1; // Obtener el mes actual (1-12)
        const currentYear = today.getFullYear(); // Obtener el año actual

        const data = await getCountRequestsMonth((this.selectedType === "all") ? 3 : this.selectedType, state); // Llamada a la API

        // Filtrar datos para que solo contengan información del mes y año actuales
        const currentMonthYearData = data.filter(
          (item) => item.month === currentMonth && item.year === currentYear
        );

        // Mapear la cantidad de solicitudes
        const count = currentMonthYearData.map(
          (item) => item.cantidad_solicitudes
        );

        // Rellenar el resto de días del mes con ceros si no hay datos
        const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
        const result = Array.from({ length: daysInMonth }, (_, i) => {
          return count[i] || 0; // Rellenar con cero si no hay solicitudes
        });

        return result;
      } else if (this.selectedDateRange === "semanal") {
        try {
          const rawData = await getCountRequestsWeek((this.selectedType === "all") ? 3 : this.selectedType, state);
          const daysOfWeek = ["Lun", "Mar", "Mié", "Jue", "Vie"];

          // Crear un objeto para almacenar solicitudes por cada día de la semana
          const requestsByDay = daysOfWeek.reduce((acc, day) => {
            acc[day] = 0; // Inicializar en cero
            return acc;
          }, {});

          // Rellenar requestsByDay con los datos obtenidos del backend
          rawData.forEach((item) => {
            requestsByDay[item.dia_semana] = item.total_solicitudes; // Asignar el total de solicitudes al día correspondiente
          });

          // Convertir a un array con los valores en el orden correcto para el gráfico
          return daysOfWeek.map((day) => requestsByDay[day]);
        } catch (error) {
          console.error("Error al obtener datos semanales:", error);
          return [0, 0, 0, 0, 0]; // En caso de error, devolver un array de ceros
        }
      } else if (this.selectedDateRange === "diario") {
        const today = new Date();
        const currentDay = today
          .toLocaleString("es-ES", { weekday: "short" })
          .toLowerCase(); // Obtener el día actual y convertir a minúsculas

        const data = await getCountRequestsWeek((this.selectedType === "all") ? 3 : this.selectedType , state); // Llamada a la API

        // Buscar el dato del día actual, también asegurando que dia_semana esté en minúsculas
        const todayData = data.find(
          (item) => item.dia_semana.toLowerCase() === currentDay
        );

        // Si no hay datos, asignar cero
        const count = todayData ? todayData.total_solicitudes : 0;

        return [count]; // Devolver un array con el conteo del día actual
      }

      return []; // Si no hay datos para el rango seleccionado
    },
    getCurrentWeek() {
      // Obtener la semana actual del año
      const today = new Date();
      const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
      const pastDaysOfYear = (today - firstDayOfYear) / 86400000;

      return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7); // Número de la semana actual
    },
  },
  mounted() {
    this.updateChartData(); // Inicializar los datos del gráfico al montar el componente
  },
};
