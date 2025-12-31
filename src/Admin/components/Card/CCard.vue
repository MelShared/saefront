<template>
    <section class="Card">
        <h4 class="Card__title">{{ title }}</h4>
        <section class="Card__content">
            <span class="Card__content--number">{{ number }}</span>
            <p class="Card__content--message" v-if="message">{{ message }}</p>
        </section>
        <div class="Card__status">
            <template v-if="isSelect">
                <select class="Card__status--select" v-model="localStatus" @change="updateStatus">
                    <option v-for="option in options" :key="option" :value="option">
                        {{ option }}
                    </option>
                </select>
            </template>
            <template v-else>
                <h3>{{ status }}</h3>
            </template>
        </div>
    </section>
</template>
<script src="./CCard.script.js"></script>