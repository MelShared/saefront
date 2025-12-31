<template>
  <div class="CInput">
    <label v-if="label" :for="id" class="CInput-label">{{ label }}</label>
    <div class="CInput-wrapper">
      <img v-if="icon" :src="icon" loading="lazy" :alt="iconAlt" class="CInput-wrapper--img" />
      <input :type="type" :id="id" :placeholder="placeholder" :value="value" :class="[inputClass, 'CInput-input']"
        :disabled="disabled" />
    </div>
  </div>
</template>
<script src="./CInput.script.js"></script>
