export default {
  name: "CCard",
  props: {
    title: {
      type: String,
      required: true,
    },
    number: {
      type: Number,
      required: true,
    },
    message: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      required: "Anticipo Regalías",
    },
    isSelect: {
      type: Boolean,
      default: false,
    },
    options: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      localStatus: this.status || "Anticipo Regalías",
    };
  },
  emits: ['update:status'],
  mounted() {
    if (!this.status) {
      this.$emit("update:status", this.localStatus);
    }
  },
  methods: {
    updateStatus() {
      this.$emit("update:status", this.localStatus);
    },
  },
};
