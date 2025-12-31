<template>
    <nav class="Sidebar" :class="{ collapsed: isCollapsed, 'mobile-open': mobileOpen }">
        <div class="Sidebar-logo-row">
            <div class="Sidebar-logo">
                <img :src="logo_siss" loading="lazy" alt="siss" class="Sidebar-logo--img">
            </div>
            <button class="Sidebar-hamburger" @click="toggleSidebar" aria-label="Toggle sidebar">&#9776;</button>
        </div>

        <hr class="Sidebar-divider" />

        <div class="Sidebar-content">
            <div class="Sidebar-info">
                <p class="Sidebar-user-info--email">{{ user.email }}</p>
                <p class="Sidebar-user-info--name">{{ user.name }}</p>
                <p class="Sidebar-user-info--code">CÓDIGO SOCIO: {{ user.memberCode }}</p>
            </div>
        </div>

        <div class="Sidebar-logout">
            <CButton title="Cerrar Sesión" :imgSrc="icon_logout" @click="logout" :buttonClass="'Button__sidebar'"
                :imgClass="'DefaultButton--img'" />
        </div>
    </nav>
    <div v-if="mobileOpen" class="Sidebar-backdrop" @click="closeSidebar"></div>
</template>
<script src="./CSidebar.script.js"></script>