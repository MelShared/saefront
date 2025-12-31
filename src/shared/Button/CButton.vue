<template>
    <button :class="[buttonClass, 'Button-content']" @click="handleClick">
        <img v-if="imgSrc" loading="lazy" :src="imgSrc" :alt="imgAlt" :class="[imgClass, 'Button-img']" />
        <span :class="[textClass, 'Button-text']">{{ title }}</span>
    </button>
</template>
<script src="./CButton.script.js"></script>