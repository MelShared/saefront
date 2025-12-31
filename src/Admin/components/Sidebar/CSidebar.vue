<template>
    <nav class="Sidebar SidebarAdmin" :class="{ collapsed: isCollapsed, 'mobile-open': mobileOpen }">
        <div class="SidebarAdmin-logo-row">
            <div class="SidebarAdmin-logo">
                <img :src="logo_sae" alt="sae" class="SidebarAdmin-logo--img">
            </div>
            <button class="SidebarAdmin-hamburger" @click="toggleSidebar" aria-label="Toggle sidebar">&#9776;</button>
        </div>
        <hr class="SidebarAdmin-divider" />
        <ul class="SidebarAdmin-list">
            <li v-for="(item, index) in items" :key="index" class="SidebarAdmin-item">
                <router-link :to="item.href" class="SidebarAdmin-link" active-class="active-link">
                    <img v-if="item.imgSrc" :src="item.imgSrc" :alt="item.text" class="SidebarAdmin-icon" />
                    <span class="SidebarAdmin-link-text">{{ item.text }}</span>
                </router-link>
            </li>
        </ul>
        <div class="SidebarAdmin-logout">
            <CButton title="Cerrar Sesión" :imgSrc="icon_logout" @click="logout" :buttonClass="'Button__sidebar'"
                :imgClass="'DefaultButton--img'" />
        </div>
    </nav>
    <div v-if="mobileOpen" class="SidebarAdmin-backdrop" @click="closeSidebar"></div>
</template>
<script src="./CSidebar.script.js"></script>