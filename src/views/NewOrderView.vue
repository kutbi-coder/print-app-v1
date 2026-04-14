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
    <ProductCompanySearch @updateContactData="getCustomerData" />

    <!-- v-model="form.customer" muss eingefügt werden!-->
    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 gap-12">
        <!-- form.productType-->
        <ProductArtComp @updateProductArtData="getProductArtData" />

        <!-- form.productFormat -->
        <ProductVerarbeitungComp
            @collectVerarbeitunsData="storeVerarbeitunsgData"
        />

        <!-- form.productVorstufe -->
        <ProductVorstufeComp @updateVorstufeData="storeProductVorstufeData" />

        <!-- Freihandskizze - Canvas -->
        <ProductSkizzeComp />
        <!-- Canvas -> (Unterschrift) -->
        <OrderSignatureComp @storeSignatureData="storeOrderSignature" />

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
    <!-- For Testing something -->
    <footer>
        <button
            class="bg-gray-500 px-4 py-2 text-white hover:bg-red-500 rounded-md"
            @click="cleanOrder"
        >
            Clean Order
        </button>
    </footer>
</template>

<script setup lang="js">
//console.clear();

import {reactive, onMounted} from 'vue';
import {useRouter} from 'vue-router';

import {useOrderStore} from '../stores/modules/orderStore';
//import {useCustomersStore} from '../stores/modules/customersStore';
import ProductCompanySearch from '../components/products/ProductCompanySearch.vue';
import ProductArtComp from '../components/products/ProductArtComp.vue';
import ProductVerarbeitungComp from '../components/products/ProductVerarbeitungComp.vue';
import ProductVorstufeComp from '../components/products/ProductVorstufeComp.vue';
import ProductSkizzeComp from '../components/products/ProductSkizzeComp.vue';
import OrderSignatureComp from '../components/products/OrderSignatureComp.vue';
import {v4 as uuidv4} from 'uuid';
import {
    HEADING,
    INFO,
    HINWEIS,
    MOUNTED,
    MAIN_VIEW,
    CHILD_VIEW,
    HELPER,
} from '../assets/js/.config.js';
console.info('%cNewOrderView setup ...', INFO);
const router = useRouter();
const orderStore = useOrderStore();

// ['Auftragseingang', 'Bearbeitung', 'Stornieren', 'Erledigt']
const order = reactive({
    order_id: '',
    status: '',
    createdAt: new Date(),
    customer: {
        contactId: '',
        contactName: '',
        companyId: '',
        companyName: '',
    },
    produkt: {
        produktAuswahl: {
            productType: '',
            productPages: '',
            productMaterial: '',
            productGrammatur: '',
            productFormat: '',
            pdf: null,
        },
        produktVerarbeitung: {
            weiterverarbeitung: {
                falzen: '',
                heften: '',
                sonstiges: [],
                nummerierung: '',
                hardcover: '',
                schrauben: '',
                metallecken: '',
                eckenAbrunden: '',
            },
            veredelung: {
                laminierung: [],
                praegung_lackierung: [],
                stanzen: [],
                doppeltbogen: [],
            },
            schneidenVerpacken: false,
        },
        produktVorstufe: {
            layout: '',
            layouttermin: '',
            liefertermin: '',
            musteransicht: [],
            druck: '',
            preisstaffelung: [],
            stueckzahl: 0,
            produktpreis: 0,
        },
        skizze: {
            imageData: {},
            blob: Blob,
            png: null,
            jpeg: null,
            link: HTMLAnchorElement,
            toDataUrl: '',
        },
    },
    signature: {
        employeeJpeg: '',
        employeeLink: document.createElement('a'),
        employeePNG: '',
        customerJpeg: '',
        customerLink: document.createElement('a'),
        customerPNG: '',
    },
});

const orders = [];

// OnMounted
onMounted(() => {
    //console.clear()
    order.order_id = uuidv4();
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
    //console.clear();
    order.status = 'Auftragseingang/-annahme';
    console.log('%chandleSubmit is working', HINWEIS);
    console.log('%cBestellungen: ', HINWEIS, order);
    //orders.push(order);
    orderStore.addOrder(order);

    router.push('/neu');
};

const getCustomerData = (data) => {
    //console.clear();
    console.info('%cgetCustomerData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.customer);
};
/**
 * Storing data from child(ProductArtComp) to parent(NewOrderView)
 * @param data: Object
 */
const getProductArtData = (data) => {
    console.info('%cgetProductArtData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktAuswahl);
};

const storeVerarbeitunsgData = (data) => {
    //console.clear();
    console.info('%cstoreVerarbeitungsData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktVerarbeitung);
    //console.log(data, order.produkt.produktVerarbeitung);
};

const storeProductVorstufeData = (data) => {
    //console.clear();
    console.info('%cstoreProductVorstufeData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktVorstufe);
    //console.log(data, order.produkt.produktVorstufe);
};

/**
 * Storing signature from child(OrderSignatureComp) to parent.
 *
 * @param data
 */
const storeOrderSignature = (data) => {
    //console.clear();
    console.info('%cstoreOrderSignature(NewOrderView):', MAIN_VIEW);
    // Source - https://stackoverflow.com/a/14379304
    // Posted by Denys Séguret, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-04-07, License - CC BY-SA 4.0

    iterateObjectData2ViewData(data, order.signature);
};

const cleanOrder = () => {
    console.info('%ccleanOrder:', INFO);
    console.table(order);
    const obj = {...order};
    console.log(obj);
};

/***** HELPER-FUNCTIONS *****/
const iterateObjectData2ViewData = (obj, toData) => {
    console.info('%citerateObjectData2ViewData(NewOrderView):', HELPER);
    if (Object.keys(obj).length > 0) {
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                //console.log('Data:', key);
                toData[key] = obj[key];
            }
        }
        console.log('%cOrder entries:', HINWEIS, order);
    }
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
