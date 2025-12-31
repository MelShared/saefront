<template>
    <section class="Login">
        <aside :class="['Login__logo', { expanded: isExpanded }]">
            <section>
                <!-- Mostrar mensaje de Bienvenido primero -->
                <transition name="fade">
                    <div v-if="showMessage" class="Login__message">Bienvenido</div>
                </transition>

                <!-- Mostrar el logo después del mensaje -->
                <img class="Login__logo--img" :class="{ visible: showLogo }" :src="logo_sae" alt="Logo del sistema" />
            </section>
        </aside>
        <section class="Login__content" v-if="!isExpanded">
            <router-view></router-view>
        </section>
    </section>
</template>
<script src="./LoginView.script.js"></script>