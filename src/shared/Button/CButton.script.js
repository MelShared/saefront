export default {
  name: "CButton",
  props: {
    title: {
      type: String,
      required: true,
    },
    imgSrc: {
      type: String,
      default: null,
    },
    imgAlt: {
      type: String,
      default: "",
    },
    buttonClass: {
      type: String,
      default: "",
    },
    imgClass: {
      type: String,
      default: "",
    },
    textClass: {
      type: String,
      default: "",
    },
    onClick: {
      type: Function,
      default: () => {},
    },
  },
  computed: {
    buttonClasses() {
      return ["Button", this.buttonClass];
    },
  },
  methods: {
    handleClick(event) {
      event.preventDefault();
      this.$emit("click", event);
    },
  },
};
