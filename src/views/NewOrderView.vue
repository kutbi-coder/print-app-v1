<template>
    <div
        class="max-w-4xl max-auto bg-white p-4 shadow-lg rounded-lg border border-gray-100"
        data-role="druckauftrag"
    >
        <h1
            class="text-2xl font-bold text-gray-800 mb-6 flex items-center-gap-2"
        >
            <span>Neuer Druckauftrag</span>
        </h1>
    </div>

    <!-- Customer Components -->
    <ProductCompanySearch />

    <!-- v-model="form.customer" muss eingefügt werden!-->
    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 gap-12">
        <!-- form.productType-->
        <ProductArtComp />

        <!-- form.productFormat -->
        <ProductVerarbeitungComp />

        <!-- form.productVorstufe -->
        <ProductVorstufeComp />

        <!-- Freihandskizze - Canvas -->
        <ProductSkizzeComp />
        <!-- Canvas -> (Unterschrift) -->
        <OrderSignatureComp />

        <!-- Buttons: Abbrechen & Confirm/Bestätigen -->
        <div class="flex justify-end gap-3 mt-4 pt-3">
            <button
                class="bg-gray-500 px-4 py-2 text-white hover:bg-red-500 rounded-md"
                @click="$router.push('/')"
            >
                Abbrechen
            </button>
            <button
                class="bg-gray-500 px-6 py-2 hover:bg-vue-green text-white font-semibold hover:bg-opacity-90 rounded-md transition shadow-md"
                type="submit"
            >
                Auftrag anlegen
            </button>
        </div>
    </form>
</template>

<script setup lang="js">
console.clear();
/*
interface Item {
    id: String;
    customer: String;
    productArt: {
        type: String;
        format: String;
        weight: Number;
        quantity: Number;
    };
    status: String;
    createdAt: Date;
    employeeJpeg: String;
    customerJpeg: String;
}
*/
//import {HEADING, INFO, MOUNTED} from '../assets/js/.config.js';
import {reactive, onMounted} from 'vue';
import {useRouter} from 'vue-router';
import {
    MOUNTED,
    ERROR,
    HEADING,
    INFO,
    SUCCESS,
    WARNING,
    HINWEIS,
} from '../assets/js/.config.js';

import {useOrderStore} from '../stores/modules/orderStore';

import ProductCompanySearch from '../components/products/ProductCompanySearch.vue';
import ProductArtComp from '../components/products/ProductArtComp.vue';
import ProductVerarbeitungComp from '../components/products/ProductVerarbeitungComp.vue';
import ProductVorstufeComp from '../components/products/ProductVorstufeComp.vue';
import ProductSkizzeComp from '../components/products/ProductSkizzeComp.vue';
import OrderSignatureComp from '../components/products/OrderSignatureComp.vue';
import {v4 as uuidv4} from 'uuid';

console.info('%cNewOrderView setup ...', INFO);
const router = useRouter();
const orderStore = useOrderStore();

const order = reactive({
    id: '',
    customer: {
        contactId: '',
        contactName: '',
        companyId: '',
        companyName: '',
    },
    productArt: {
        type: '',
        format: '',
        weight: 0,
        quantity: 0,
    },
    status: ['Auftragseingang', 'Bearbeitung', 'Stornieren', 'Erledigt'],
    createdAt: 0,
    productPrestage: {
        layout: '',
        layouttermin: '',
        liefertermin: '',
        musteransicht: [],
        druck: '',
        preisstaffelung: [],
        stueckzahl: 0,
        produktpreis: 0,
    },
    employeeJpeg: '',
    customerJpeg: '',
});

const orders = [];

// OnMounted
onMounted(() => {
    //console.clear()
    console.log('%cNewOrderView mounted ...', MOUNTED);
    console.info('Order - Data: ', order);
});

const createOrder = () => {
    order.id = uuidv4();
    order.createdAt = Date();
    order.customer.contactId = uuidv4();
    order.customer.contactName = 'Lutz';

    return order;
};

// Handling Submit: Calls orderStore.createOrder()
const handleSubmit = () => {
    console.clear();
    console.log('%chandleSubmit is working', HINWEIS, 'Order: ', order);
    orders.push(createOrder());
    console.log('Bestellungen: ', orders);
    orderStore.addOrder(orders);
    //order.createOrder({...form});

    //router.push('/');
};
</script>

<style scoped>
[data-role='druckauftrag'] {
    margin: 0 0 2.5rem 0;
}
[data-role='druckauftrag'] > h1 {
    color: seagreen;
}
</style>
