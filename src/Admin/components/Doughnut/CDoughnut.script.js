import { Doughnut } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale
);

export default {
  components: {
    DoughnutChart: Doughnut,
  },
  props: {
    chartData: {
      type: Object,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    numAdvanced: {
      type: Number,
      required: true
    },
    numPayment: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      chartOptions: {
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    };
  },
};
