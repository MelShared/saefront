<template>
    <section class="CModal" v-if="isVisible" :class="modalClass">
        <div class="CModal-overlay"></div>
        <section class="CModal__content">
            <header class="CModal__content--header">
                <!-- <button class="CModal__close" @click="closeModal" aria-label="Cerrar">&times;</button> -->
                <img v-if="imageSrc" loading="lazy" :src="imageSrc" alt="Modal Image" class="CModal__image" />
                <h2 class="CModal__content--h2">{{ title }}</h2>
            </header>
            <section class="CModal__content--body">
                <p v-if="message">{{ message }}</p>
                <div class="CModal__content--wrapper">
                    <slot></slot>
                </div>
            </section>
            <footer class="CModal__content--footer">
                <component v-for="(button, index) in buttons" :key="index" :is="button.component" v-bind="button.props"
                    @click="button.action" />
            </footer>
        </section>
    </section>
</template>
<script src="./CModal.script.js"></script>