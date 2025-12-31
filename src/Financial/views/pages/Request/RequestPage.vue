<template>
  <section class="RequestPage">
    <h3 class="UpdateTable__title">Estado de solicitud</h3>
    <section class="UpdateTable__options">
      <section class="UpdateTable__states">
        <CButton title="Transacción" :buttonClass="'StateButton'" :imgClass="'SmallButton-img'"
          :imgSrc="icon_transaction" @click="openChangeStateModal(6)" />
        <CButton title="Pagar" :buttonClass="'StateButton'" :imgClass="'SmallButton-img'" :imgSrc="icon_dollar"
          @click="openChangeStateModal(3)" />
      </section>
      <section class="UpdateTable__filter">
        <CButton title="Banco Socio" :buttonClass="'DownloadButton'" :imgClass="'SmallButton-img'" :imgSrc="icon_excel"
          @click="downloadSelectedAsExcel" />
        <CInput id="search" placeholder="Buscar" :value="searchText" :icon="icon_search" @input="handleInputSearch" />
      </section>
    </section>
    <section class="UpdateTable__pagination-controls"
      style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
      <span class="UpdateTable__pagination-info">
        Mostrando <strong>{{ currentPage }}</strong> de <strong>{{ totalPages }}</strong> páginas
      </span>
      <div class="UpdateTable__dropdown">
        <label for="rowsPerPage" style="margin-right: 0.5rem;">Mostrar:</label>
        <select id="rowsPerPage" v-model="rowsPerPage">
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="20">20</option>
          <option :value="50">50</option>
        </select>
      </div>
    </section>
    <section class="UpdateTable__content">
      <RequestTable :data="filteredItems" :rowsPerPage="rowsPerPage" :currentPage="currentPage"
        @update-request="handleUpdateRequest" @selected-rows="handleSelectedRows" @page-change="handlePageChange" />
    </section>
  </section>
  <CModal v-if="currentModal.visible" :title="currentModal.title" :message="currentModal.message"
    :buttons="currentModal.buttons" :isVisible="currentModal.visible" :imageSrc="currentModal.image"
    @close="closeModal" />
</template>
<script src="./RequestPage.script.js"></script>