<script lang="ts">
import {ref, computed, onMounted, defineComponent} from 'vue';
import {RouterLink, RouterView} from 'vue-router';
/* Import CustomersStore & Components */
import {useCustomersStore} from '../stores/modules/customersStore';
import {
    HEADING,
    SUCCESS,
    WARNING,
    ERROR,
    INFO,
    HINWEIS,
    MOUNTED,
    UPDATED,
} from '../assets/js/.config.js';
import ContactComp from '../components/customers/ContactComp.vue';

/*
interface customerData {
    customerID: string;
    name: string;
    surname: string;
    phone: string;
    email: string;
    role: string;
    createdAt: Date;
    department: string;
    contactData: {
        name: string;
        surname: string;
        phone: string;
        email: string;
        whatsUpNumber: string;
    };
    companyData: {
        companyID: string;
        companyName: string;
        address: string;
        zipCode: number;
        city: string;
        street: string;
        number: string;
        webpage: string;
    };
    orders: [];
    kunde: [];
    loading: false;
}
const customerData: customerData = {
    customerID: '',
    name: '',
    surname: '',
    phone: '',
    email: '',
    role: '',
    createdAt: new Date(),
    department: '',
    contactData: {
        name: '',
        surname: '',
        phone: '',
        email: '',
        whatsUpNumber: '',
    },
    companyData: {
        companyID: '',
        companyName: '',
        address: '',
        zipCode: 0,
        city: 'Berlin',
        street: '',
        number: '',
        webpage: '',
    },
    orders: [],
    kunde: [],
    loading: false,
};
*/

interface Data {
    kunden: [];
    count: number;
    visible: boolean;
}

export default {
    components: {ContactComp},
    setup(props, ctx) {
        const customersStore = useCustomersStore();
        customersStore.fetchCustomers();
        const filter = 'all';
        //console.log(props);
        return {customersStore, filter};
    },
    data(): Data {
        return {
            kunden: [],
            count: 0,
            visible: false,
        };
    },
    mounted() {
        //console.clear();
        console.info('%cCustomersView mounted:', MOUNTED);
        this.visible = true;
        console.log('Visible: ', this.visible);
    },
    updated() {
        //console.clear();
        console.info('%cCustomersView updated:', UPDATED);
        console.log('Kunden: ', this.kunden);
    },
    methods: {
        handleCustomer: (msg: string) => {
            console.clear();
            console.info('%chandleCustomer ...', HEADING, msg);
        },
        handleCustomerUpdate(customer_id: string, company_id: string) {
            console.info(
                '%chandleCustomerUpdate: ',
                INFO,
                customer_id,
                company_id,
            );
        },
    },
};
</script>
<!-- Template-Part -->
<template>
    <!-- HEADER -->
    <header>
        <h1>Customers - Kundendatenbank</h1>
        <h2>Verwaltung der Kunden und Aufträge</h2>
        <p>MongoDB erledigt das für dich</p>
    </header>
    <!-- Router-Link -->
    <RouterLink
        to="/customers-form"
        class="bg-vue-green hover:bg-opacity-90 text-white px-4 py-2 rounded-lg font-bold shadow-sm transition"
    >
        + Neuen Kunden anlegen
    </RouterLink>
    <main>
        <!-- loading -->

        <!-- -->
        <div v-if="visible" class="customer-list">
            <h2 class="text-slate-400 text-1xl">CustomersStore loading ...</h2>
            <h3 class="text-slate-600 text-2xl">Kundenliste</h3>
            <ul
                class="grid grid-cols-1 xl:grid-cols-3 gap-y-10 gap-x-4 items-start p-8"
            >
                <li
                    class="relative flex flex-col sm:flex-row xl:flex-col items-start p-2"
                    v-for="kunde in customersStore.kunden"
                    @click="
                        handleCustomerUpdate(
                            kunde.customer.customerID,
                            kunde.company.companyID,
                        )
                    "
                >
                    <div class="order-1 sm:ml-4 xl:ml-0 p-2">
                        <h3 class="mb-1 text-slate-900 font-semibold">
                            <span
                                class="text-2xl mb-1 block leading-6 text-indigo-700"
                                >{{ kunde.company.companyName }}</span
                            >Wilkommen ...
                        </h3>
                        <!-- Kundendaten -->
                        <div class="prose prose-slate prose-sm text-slate-600">
                            <p>
                                Kunde:
                                <span class="text-2xl text-blue-500"
                                    >{{ kunde.customer.name }},
                                    {{ kunde.customer.surname }}</span
                                ><br />
                                <span class="text-1xl text-slate-300"
                                    >{{ kunde.customer.phone }} </span
                                ><br />
                                <span class="text-1xl text-slate-300">{{
                                    kunde.customer.email
                                }}</span>
                            </p>
                        </div>
                        <!-- Kontaktdaten -->
                        <div class="prose prose-slate prose-sm text-slate-600">
                            <p>
                                Kontaktpersonendaten:
                                <span class="text-2xl text-green-300"
                                    >{{ kunde.contact.name }},
                                    {{ kunde.contact.surname }}</span
                                ><br />
                                <span class="text-1xl text-slate-300"
                                    >{{ kunde.contact.phone }} </span
                                ><br />
                                <span class="text-1xl text-slate-300">{{
                                    kunde.contact.email
                                }}</span>
                            </p>
                        </div>
                        <a
                            class="group inline-flex items-center h-9 rounded-full text-sm font-semibold whitespace-nowrap px-3 focus:outline-none focus:ring-2 bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 focus:ring-slate-500 mt-6"
                            href="customers-form"
                        >
                            More details ...
                            <svg
                                class="overflow-visible ml-3 text-slate-300 group-hover:text-slate-400"
                                width="3"
                                height="6"
                                viewBox="0 0 3 6"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path d="M0 0L3 3L0 6"></path>
                            </svg>

                            <span class="sr-only"
                                >Complete Company and Contact details ...</span
                            >
                        </a>
                    </div>
                    <div
                        class="m-2 shadow-md rounded-lg bg-slate-50 w-full sm:w-[15rem] sm:mb-0 xl:mb-6 xl:w-[17rem]"
                    >
                        <p class="text-1xl text-slate-300">
                            Firmen-Id :
                            <span class="text-1xl text-slate-500">{{
                                kunde.company.companyID
                            }}</span>
                        </p>
                        <p class="text-1xl text-slate-300">
                            Firmenanschrift :
                            <span class="text-1xl text-slate-500"
                                >{{ kunde.company.zipCode }}
                            </span>
                            <span class="text-1xl text-slate-500">
                                {{ kunde.company.city }} </span
                            ><br />
                            <span class="text-1xl text-slate-500">{{
                                kunde.company.street
                            }}</span>
                            <span class="text-1xl text-slate-500">{{
                                kunde.company.number
                            }}</span>
                        </p>

                        <img
                            :src="kunde.company.logo"
                            alt="Comapny Logo"
                            class="mt-1"
                            width="1216"
                            height="640"
                        />
                    </div>
                </li>
            </ul>
        </div>
    </main>
</template>
<!-- Scoped-Style--Part -->
<style scoped>
header {
    color: crimson;
    /*background-color: rgba(210, 210, 223, 0.8);*/
    padding: 0.25rem;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    font-size: 1.5rem;
}
main,
hr {
    margin: 1rem 0 !important;
}

hr {
    border: 1.25px dashed crimson;
}

[data-role='confirm-all-data'] {
    text-align: end;
    margin: 1rem 1rem 0 0;
}

.customer-list ul li {
    text-align: center;
    border: 1.25px solid rgba(210, 210, 223, 0.8);
    border-radius: 11px;
    padding: 1rem 0;
    margin: 1rem 0;
}

.customer-list ul li:hover {
    background-color: aliceblue;
}
</style>
