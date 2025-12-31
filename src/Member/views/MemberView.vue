<template>
    <section class="PaymentView">
        <aside class="PaymentView__sidebar">
            <CSidebar />
        </aside>
        <section class="PaymentView__content">
            <header class="PaymentOptions__header">
                <img :src="logo_sayce" loading="lazy" alt="logo" class="PaymentOptions__header--img">
            </header>
            <router-view></router-view>
        </section>
    </section>
</template>
<script src="./MemberView.js"></script>