<template>
    <section class="CUploader">
        <div class="CUploader_drop" @dragover.prevent @drop="handleFileDrop" @dragenter.prevent>
            <input type="file" :accept="allowedFormats" @change="handleFileInput" :id="fileType" style="display: none"
                ref="fileInput" />
            <p v-if="!fileName">{{ dropText }}</p>
            <button type="button" class="CUploader-btn" @click="triggerFileInput">Seleccionar archivo</button>
        </div>
        <div v-if="file" class="CUploader-info">
            <img :src="icon_doc" alt="doc" class="CUploader-img" />

            <!-- Barra de carga (simulación) -->
            <div class="CUploader-progress">
                <div class="CUploader-progress--data">
                    <p class="CUploader--name">{{ file.name }}</p>
                    <p class="CUploader--size">{{ formatFileSize(file.size) }}</p>
                </div>
                <div class="CUploader-progress-bar" :style="{ width: `${progress}%` }"></div>
            </div>

            <!-- Botón para eliminar -->
            <img :src="icon_trash" alt="Eliminar archivo" class="CUploader-delete" @click="removeFile" />
        </div>
    </section>
</template>
<script src="./CUploader.script.js"></script>