<template>
    <div class="CInput">
        <label v-if="label" :for="id" class="CInput-label">{{ label }}</label>
        <div class="CInput-wrapper">
            <span v-if="icon" class="CSelect-icon">
                <img :src="icon" loading="lazy" :alt="iconAlt" class="CSelect-icon--img" />
            </span>
            <select :id="id" :name="name" class="CInput-input" :value="value" @change="handleChange">
                <option v-for="option in options" :key="option.value" :value="option.value">
                    {{ option.text }}
                </option>
            </select>
        </div>
    </div>
</template>
<script src="./CSelect.script.js"></script>