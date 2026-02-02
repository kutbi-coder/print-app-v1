<script setup lang="">
import {RouterLink, RouterView} from 'vue-router';
import {computed, ref, onMounted} from 'vue';
import {useStore} from '../stores/Store.js';
import {ERROR, HEADING, INFO, SUCCESS, WARNING} from '../assets/js/.config.js';
//import {orderStore} from '../stores/modules/orderStore';
//ref[({ customer: 'Müller' }, { customer: 'Walther' })]
const orderStore = useStore();

const inProductionCount = computed(
    () => orderStore.items.filter((o) => o.status === 'Druck').length,
);
const readyCount = computed(
    () => orderStore.items.filter((o) => o.status === 'Versandfertig').length,
);

const getStatusStyle = (status) => {
    const styles = {
        Eingegangen: 'bg-gray-100 text-gray-600',
        Druck: 'bg-blue-100 text-blue-700',
        Versandfertig: 'bg-green text-green-700',
    };
    return styles[status] || 'bg-gray-100 tex-gray-600';
};

onMounted(() => {
    console.clear();
    console.info('%cDashboard mounted ...', HEADING);
});
</script>

<template>
    <div class="space-y-8">
        <!-- HEADER -->
        <header class="flex justify-between items-end">
            <div>
                <h1 class="text-3xl font-extrabold text-gray-900">
                    Produktions-Dashboard
                </h1>
                <p class="text-gray-500">
                    Übersicht der aktuellen Druckaufträge
                </p>
            </div>
            <!-- Router-Link -->
            <RouterLink
                to="/neu"
                class="bg-vue-green hover:bg-opacity-90 text-white px-4 py-2 rounded-lg font-bold shadow-sm transition"
            >
                + Neuer Auftrag
            </RouterLink>
        </header>
        <!-- ORDER-STATUS -->
        <div
            class="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-role="orderStatus"
        >
            <div
                class="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            >
                <p class="text-sm font-medium text-gray-500">Gesamt</p>
                <p class="text-3xl font-bold text-gray-900">Länge: {{}}</p>
                <!-- orderStore.items.length -->
            </div>
            <!-- Produktion -->
            <div
                class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-400"
            >
                <p class="text-sm fint-medium text-gray-500 uppercase">
                    In Produktion
                </p>
                <p class="text-3xl font-bold text-gray-900">
                    inProductionCount{{}}
                </p>
            </div>
            <!-- Abholbereit -->
            <div
                class="bg-white p-6 rounded-xl shadow-sm border dorder-gray-100 border-l-4 border-l-green-400"
            >
                <p class="text-sm font-medium text-gray-500 uppercase">
                    Abholbereit
                </p>
                <p class="text-3xl font-bold text-gray-900">readyCount{{}}</p>
            </div>
        </div>

        <!-- Auftragstabelle -->
        <div
            class="bg-white shadow-md rounded-xl overflow-hidden border border-gray-200"
        >
            <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th
                            class="px-6 py-4 text-sm font-semibold text-gray-600"
                        >
                            ID
                        </th>
                        <th
                            class="px-6 py-4 text-sm font-semibold text-gray-600"
                        >
                            Kunde
                        </th>
                        <th
                            class="px-6 py-4 text-sm font-semibold text-gray-600"
                        >
                            Produkt
                        </th>
                        <th
                            class="px-6 py-4 text-sm font-semibold text-gray-600"
                        >
                            Details
                        </th>
                        <th
                            class="px-6 py-4 text-sm font-semibold text-gray-600"
                        >
                            Status
                        </th>
                    </tr>
                </thead>
                <!-- tbody -->
                <tbody class="divide-y divide-gray-100">
                    <tr v-for="order in orderStore.items" :key="order.id">
                        <td class="px-6 py-4 font-mono text-xs text-gray-400">
                            #
                            {{ order.id.toString().slice(-4) }}
                        </td>
                        <td class="px-6 py-4 font-bold text-gray-600">
                            {{ order.customer }}
                        </td>
                        <td class="px-6 py-4 text-gray-600">
                            {{ order.productType }}
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-600">
                            {{ order.format }} | {{ order.paperWeight }}g |
                            {{ order.quantity }} Stk.
                        </td>
                        <td class="px-6 py-4 text-center">
                            <span
                                :class="getStatusStyle(order.status)"
                                class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                                >{{ order.status }}</span
                            >
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
