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
    <h3>Bestellungen - Anzahl:{{ orderItems }}</h3>
    <!-- v-model="form.customer" muss eingefügt werden!-->
    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 gap-12">
        <!-- form.productType  -->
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
                @reset-produkt-auswahl="cleanOrder"
                type="submit"
            >
                Auftrag anlegen
            </button>
        </div>
    </form>
    <!-- For Testing something -->
    <footer>
        <section class="text-1xl mx-3">
            <div class="columns-3 gap-4">
                <h2>Kunden</h2>
                <p class="text-green-500">
                    Id: {{ orderStore.$state.order.customer.companyId }} <br />
                    Name:
                    {{ orderStore.$state.order.customer.companyName }}
                </p>
            </div>
            <div class="columns-3 gap-4">
                <h2>Bestellungen</h2>
                <pre class="text-red-500">
Anzahl: {{ orderStore.$state.orders.length }}</pre
                >
            </div>
        </section>
        <hr class="my-5" />
        <div>
            <button
                class="bg-gray-500 px-4 py-2 text-white hover:bg-red-500 rounded-md"
                @click="cleanOrder"
            >
                Clean Order
            </button>
        </div>
    </footer>
</template>

<script setup lang="js">
//console.clear();

import {ref, reactive, computed, onMounted, provide} from 'vue';
import {useRouter} from 'vue-router';
import {useOrderStore} from '../stores/modules/orderStore';
import {useCustomersStore} from '../stores/modules/customersStore';
// Components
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
    SUCCESS,
} from '../assets/js/.config.js';

// Component Info: console.info('%cNewOrderView setup ...', INFO);

const router = useRouter();
const orderStore = useOrderStore();
const customersStore = useCustomersStore();

// Clean data
const productCleanData = {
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
};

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
// Maybe no need to store orders here? - const orders = ref([]);
// Computed property
const orderItems = computed(() => {
    return orderStore.orders.length;
});

// Storing temporery customer-data
var customer = ref({});

// Provide
//var cleanProduktAuswahl = productData.produkt.produktAuswahl;
//provide('resetProductArtData', cleanProduktAuswahl);

/** OnMounted: handling order
 *
 */
onMounted(() => {
    //console.clear()
    order.order_id = uuidv4();
    orderStore.order = order;
    //console.log('%cNewOrderView mounted ...', MOUNTED);
    console.info('Order - Data: ', order, productCleanData);
});

/** Creating Order-Object
 *
 */
const createOrder = () => {
    order.id = uuidv4();
    order.createdAt = Date();
    order.customer.contactId = uuidv4();
    //order.customer.contactName = 'Lutz';

    return order;
};

/*---*---+ Handling Events +---*---*/

/** Handling Submit: Calls orderStore.addOrder()
 * & stores order in customersStore.kunden.bestellungen
 *
 */
const handleSubmit = () => {
    console.clear();
    order.status = 'Auftragseingang/-annahme';
    console.log('%chandleSubmit is working', HINWEIS);
    console.log('%cBestellungen: ', SUCCESS, order, orderStore.order);

    if (orderStore) {
        //console.clear();
        orderStore.addOrder(order);
        customersStore.kunden[0].bestellungen.push(orderStore.$state.orders);
    } else alert('FAILED!');

    /* Cleans entries after delay of 2.5 secs */
    setTimeout(() => {
        //cleanOrder();
        cleanOrder(productCleanData.produkt.produktAuswahl);
    }, 2500);
    /* Reload router */
    router.push('/neu');
};

/** Cleaning/Reset Entries in Inputfields(ref, reactive)
 * @param data: Object
 */
const cleanOrder = (data) => {
    //console.clear();
    console.info('%ccleanOrder:', INFO, data);
    /**/
    for (let key in order) {
        switch (key) {
            case 'order_id':
                order.order_id = data.order_id;
                break;
            case 'status':
                order.status = data.status;
                break;
            case 'createdAt':
                order.createdAt = data.createdAt;
                break;
            case 'customer':
                order.customer = customer;
                break;
            case 'produkt':
                order.produkt = {...data};

                break;
            case 'signature':
                order.signature = data.signature;
                break;
            default:
                console.error('An Error Ocurred!', key);
        }
    }

    console.log(order);
};

/*---*---+ Getting/Storing Data from Child to Parent +---*---*/

/** getCustomerData from child(ProductCustomerComp) to parent(NewOrderView)
 * Emitted from @updateContactData
 * @param data
 */
const getCustomerData = (data) => {
    //console.clear();
    //console.info('%cgetCustomerData(NewOrderView):', MAIN_VIEW);
    customer = {...order.customer};
    iterateObjectData2ViewData(data, order.customer);
};

/** Storing data from child(ProductArtComp) to parent(NewOrderView)
 * Emitted from @updateProductArtData
 * @param data: Object
 */
const getProductArtData = (data) => {
    //console.info('%cgetProductArtData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktAuswahl);
};

/** Storing data from child(ProductVerarbeitungsComp) to parent(NewOrderView)
 * This component is also a parent from other child-components:
 * Emitted by @collectVerarbeitunsData
 * So here is maybe a need to use provide/injection
 * @param data
 */
const storeVerarbeitunsgData = (data) => {
    //console.clear();
    //console.info('%cstoreVerarbeitungsData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktVerarbeitung);
    //console.log(data, order.produkt.produktVerarbeitung);
};

/** Storing skizze from child(ProductSkizzeComp) to parent.
 * Emitted by @collectSkizzeData
 * iterateObjectData2ViewData(data, order.produkt.produktSkizze);
 * @param data: Object - Collected Skizze-Data
 */
const storeSkizzeData = (data) => {};

/** Storing data from child(ProductVorstufeComp) to parent(NewOrderView)
 * Emitted by @collectVorstufeData
 * This function calls iterateObjectData2ViewData(data, order.produkt.produktVorstufe)
 * @param data: Object - Collected VorstufeData
 */
const storeProductVorstufeData = (data) => {
    //console.clear();
    //console.info('%cstoreProductVorstufeData(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.produkt.produktVorstufe);
    //console.log(data, order.produkt.produktVorstufe);
};

/** Storing signature from child(OrderSignatureComp) to parent.
 * Emitted by @collectSignatureData
 * iterateObjectData2ViewData(data, order.signature);
 * @param data: Object - Collected Signature-Data
 */
const storeOrderSignature = (data) => {
    //console.clear();
    //console.info('%cstoreOrderSignature(NewOrderView):', MAIN_VIEW);
    iterateObjectData2ViewData(data, order.signature);
};

/*---*---+ HELPER-FUNCTIONS +---*---*/

/** Received Data(Object) iterating and storing them
 * into order-object or orderStore
 * @param obj: Object - Received Object
 * @param toData: Object - Can be Order or OrderStore
 */
const iterateObjectData2ViewData = (obj, toData) => {
    //console.info('%citerateObjectData2ViewData(NewOrderView):', HELPER);
    if (Object.keys(obj).length > 0) {
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                //console.log('Data:', key);
                toData[key] = obj[key];
            }
        }
        //console.log('%cOrder entries:', HINWEIS, order);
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
