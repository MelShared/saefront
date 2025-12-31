import { icon_doc, icon_trash } from "@/assets/assets.js";

export default {
  name: "CUploader",
  props: {
    fileType: {
      type: String,
      required: true,
    },
    savedFileName: {
      type: String,
      default: "",
    },
    dropText: {
      type: String,
      default: `Para cargar su factura, por favor arrástrela y suéltela en el área designada a continuación,
                o haga clic en seleccionar archivo para buscarlo en su dispositivo.`,
    },
  },
  data() {
    return {
      icon_doc,
      icon_trash,
      file: null,
      allowedFormats: "",
    };
  },
  watch: {
    fileType: {
      immediate: true,
      handler(newType) {
        this.updateAllowedFormats(newType);
      },
    },
  },
  methods: {
    updateAllowedFormats(type) {
      switch (type) {
        case "PDF":
          this.allowedFormats = "application/pdf";
          break;
        case "JPG":
          this.allowedFormats = "image/jpeg,image/png";
          break;
        default:
          this.allowedFormats = "";
      }
    },
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    handleFileInput(event) {
      const file = event.target.files[0];
      if (file && this.isValidFile(file)) {
        this.file = this.renameFile(file, this.savedFileName);
        this.$emit("file-uploaded", this.file, this.fileType);
        this.simulateUpload();
      }
    },
    handleFileDrop(event) {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      if (file && this.isValidFile(file)) {
        this.file = this.renameFile(file, this.savedFileName);
        this.$emit("file-uploaded", this.file, this.fileType);
        this.simulateUpload();
      }
    },
    isValidFile(file) {
      const validTypes = this.allowedFormats
        .split(",")
        .map((type) => type.trim());
      const isValid = validTypes.includes(file.type);
      if (!isValid) {
        alert(`El archivo debe ser de tipo: ${this.allowedFormats}`);
      }
      return isValid;
    },
    renameFile(file, baseFileName) {
      const extension = file.name.split(".").pop();
      const fileNameWithExtension = `${baseFileName}.${extension}`;
      const blob = file.slice(0, file.size, file.type);
      return new File([blob], fileNameWithExtension, { type: file.type });
    },
    formatFileSize(size) {
      return (size / 1024).toFixed(2) + " KB";
    },
    simulateUpload() {
      this.uploadProgress = 0;
      const interval = setInterval(() => {
        if (this.uploadProgress < 100) {
          this.uploadProgress += 10;
        } else {
          clearInterval(interval);
        }
      }, 200); // Simula una subida de archivo en 2 segundos
    },
    removeFile() {
      this.file = null;
      this.fileName = "";
      this.filePreview = "";
      this.progress = 0;
      this.$refs.fileInput.value = null;
    },
  },
};
