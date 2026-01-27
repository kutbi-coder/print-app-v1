<script setup lang="ts">
import {RouterLink, RouterView} from 'vue-router';
import LogoComp from './components/logo/LogoComp.vue';
</script>

<template>
    <div id="app-container" class="wrapper">
        <!-- Logo & Druckereidaten -->
        <LogoComp />
        <nav class="main-nav">
            <div class="nav-links">
                <RouterLink to="/">Dashboard</RouterLink>
                <RouterLink to="/customers">Customers</RouterLink>
                <RouterLink to="/neu">New Order</RouterLink>
                <RouterLink to="/employees">Employees</RouterLink>
            </div>

            <div class="user-status">
                <span class="status-indicator"></span>Produktion Online
            </div>
        </nav>
        <!-- MAIN-CONTENT -->
        <main class="">
            <RouterView />
        </main>
        <!-- Footer -->
        <footer>
            <ul>
                <li>
                    <a
                        href="https://v3.cli.vuejs.org/config/#lintonsave"
                        title="Hinweise und Tipps zu Vue CLI 2/3"
                        >Hinweise und Tipps zu Vue 2 und 3</a
                    >
                </li>
                <li>
                    <a
                        href="https://www.acciyo.com/de/pinia-vue-js-state-management-der-ultimative-guide-fur-einfache-und-modulare-stores/"
                        title="Hinweise und Tipps zu Pinia"
                        >Pinia States</a
                    >
                </li>
                <li>
                    <a
                        href="https://stackoverflow.com/questions/78114219/property-env-does-not-exist-on-type-importmeta-ts2339"
                        title="TypeScript "
                        >TypeScript ENV Error</a
                    >
                </li>
            </ul>
        </footer>
    </div>
</template>

<style>
/* Global Design */
body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f9f9f9;
}

#app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-width: 70vw;
}

.main-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 2rem;
    background-color: #2c3e50;
    color: white;
    height: 82px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-links {
    display: flex;
    gap: 20px;
}

.nav-item {
    color: #bdc3c7;
    text-decoration: none;
    font-weight: 500;
    transition: color 3s;
}

.nav-item:hover,
.router-link-active {
    color: #42b883;
}

.content {
    padding: 20px;
    flex: 1;
}

.user-status {
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 2rem;
}

.status-indicator {
    width: 10px;
    height: 10px;
    background-color: #42b883;
    border-radius: 50%;
}
footer {
    position: static;
    left: 0px;
    bottom: 0;
    display: block;
    font-size: 8pt;
    color: rgba(100, 100, 100, 0.25);
}
footer a:hover {
    color: white;
    opacity: 1;
}
</style>
