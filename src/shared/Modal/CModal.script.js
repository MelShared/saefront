import CButton from "../Button/CButton.vue";

export default {
    name: "CModal",
    props: {
        title: {
            type: String,
            require: true,
        },
        message: {
            type: String,
            require: true,
        },
        buttons: {
            type: Array,
            require: false,
            validator(value) {
                return value.every(
                    (button) =>
                        "component" in button && "action" in button && "props" in button
                );
            },
        },
        modalClass: {
            type: String,
            default: "",
        },
        isVisible: {
            type: Boolean,
            require: true,
        },
        imageSrc: {
            type: String,
        },
    },
    components: {
        CButton,
    },
    methods: {
        closeModal() {
            this.$emit("close");
        },
    },
};
