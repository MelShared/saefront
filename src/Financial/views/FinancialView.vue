<template>
    <section class="PaymentView">
        <aside class="PaymentView__sidebar">
            <CSidebar :items="menuAdmin" />
        </aside>
        <section class="PaymentView__content">
            <header class="AdminView__header">
                <section class="AdminView__rol">
                    <h2 class="AdminView__rol--h2">{{ user.rol }}</h2>
                    <p class="AdminView__rol--p">Hola {{ user.name }}</p>
                </section>
                <img :src="logo_sayce" loading="lazy" alt="logo" class="PaymentOptions__header--img">
            </header>
            <router-view></router-view>
        </section>
    </section>
</template>
<script src="./FinancialView.script.js"></script>