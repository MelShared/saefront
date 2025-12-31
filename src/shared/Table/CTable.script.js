export default {
  name: "CTable",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    rowsPerPage: {
      type: Number,
      default: 10,
    },
  },
  data() {
    return {
      currentPage: 1,
      selectedItems: [],
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.data.length / this.rowsPerPage);
    },
    paginatedData() {
      const start = (this.currentPage - 1) * this.rowsPerPage;
      const end = start + this.rowsPerPage;
      return this.data.slice(start, end);
    },
  },
  methods: {
    toggleSelectAll(event) {
      const isChecked = event.target.checked;
      this.paginatedData.forEach((item) => {
        item.selected = isChecked;
      });
      this.updateSelectedItems();
    },
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
  },
};
