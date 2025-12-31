<template>
    <section class="CViewer">
        <div v-if="pdfUrl">
            <Pdf :src="pdfUrl" />
        </div>
        <div v-else>
            <p>No hay PDF seleccionado.</p>
        </div>
    </section>
</template>
<script src="./CViewer.script.js"></script>