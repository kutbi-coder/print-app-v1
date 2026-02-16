<script lang="ts">
import {reactive, ref, defineComponent} from 'vue';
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

interface updateData {
    kunden: [];
    count: number;
    visible: boolean;
    replace: boolean;
    id: string;
    updatedData: {
        name: String;
        surname: String;
        phone: String;
        email: string;
        role: string;
        createdAt: Date;
        department: String;
        company: {
            companyName: String;
            address: String;
            zipCode: Number;
            city: string;
            street: string;
            number: string;
            webpage: string;
        };
        contact: {
            name: string;
            surname: string;
            phone: string;
            email: string;
            whatsUpNumber: string;
        };
    };
}

export default {
    components: {ContactComp},
    /* Using: props, ctx */
    setup() {
        console.clear();
        console.info('%cCustomersView setup ...', INFO);

        const customersStore = useCustomersStore();
        customersStore.fetchCustomers();
        const filter = 'all';
        const custm_id = ref('');
        const registeredData: {} = reactive({
            name: '',
            surname: '',
            phone: '030 - xxx xx xx',
            email: 'xy@xy.de',
            role: 'Print',
            createdAt: '',
            department: '',
            company: {
                companyName: '*** Neuer Firmenname ***',
                address: '',
                zipCode: 13555,
                city: '',
                street: '',
                number: '',
                webpage: '',
            },
            contact: {
                name: '',
                surname: '',
                phone: '030 - xxx xx xx',
                email: 'max.mustermann@example.com',
                whatsUpNumber: '0176 - xxx xx xx',
            },
        });

        return {customersStore, filter, registeredData, custm_id};
    },
    data(): updateData {
        return {
            kunden: [],
            count: 0,
            visible: false,
            replace: false,
            id: 'Default-Id',
            updatedData: {
                name: '',
                surname: '',
                phone: '030 - xxx xx xx',
                email: 'xy@xy.de',
                role: 'Print',
                createdAt: new Date(),
                department: '',
                company: {
                    companyName: '*** Neuer Firmenname ***',
                    address: '',
                    zipCode: 13555,
                    city: '',
                    street: '',
                    number: '',
                    webpage: '',
                },
                contact: {
                    name: '',
                    surname: '',
                    phone: '030 - xxx xx xx',
                    email: 'max.mustermann@example.com',
                    whatsUpNumber: '0176 - xxx xx xx',
                },
            },
        };
    },
    mounted() {
        //console.clear();
        console.info('%cCustomersView mounted:', MOUNTED);
        this.visible = true;
    },
    updated() {
        //console.clear();

        console.info('%cCustomersView updated:', UPDATED, this.id);
        /*
        console.log(
            'updatedData:',
            this.updatedData,
            'registredData:',
            this.registeredData,
        );*/
    },
    methods: {
        handleCustomer: (msg: string) => {
            console.clear();
            console.info('%chandleCustomer ...', HEADING, msg);
        },
        handleCustomerUpdate(eve: any, kunde: []) {
            //console.clear();
            console.info('%chandleCustomerUpdate: ', HEADING, 'kunde:', kunde);

            const elem = eve.currentTarget;
            this.custm_id = elem.id;
            const val = elem.value;
            elem.value = '';
            this.registeredData = kunde;
            console.info('%cregisteredData: ', INFO, this.registeredData);
            console.info(val, elem);
            return this.registeredData;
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
                class="grid grid-cols-1 xl:grid-cols-3 gap-y-10 gap-x-4 items-start p-1"
            >
                <li
                    class="relative flex flex-col sm:flex-row xl:flex-col items-start p-2"
                    v-for="kunde in customersStore.kunden"
                    :custm_id="kunde.id"
                    :key="kunde"
                >
                    <div class="order-1 sm:ml-4 xl:ml-0 p-2">
                        <h3 class="mb-1 text-slate-900 font-semibold">
                            <!-- Firmenname -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Firmenname:
                                <input
                                    :id="kunde.company.companyName"
                                    type="text"
                                    v-model="kunde.company.companyName"
                                    class="text-1xl text-blue-700 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                            /></label>
                        </h3>
                        <!-- Kundendaten -->
                        <div class="prose prose-slate prose-sm text-slate-600">
                            <!-- Name -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Name:
                                <input
                                    :id="kunde.name"
                                    type="text"
                                    v-model="kunde.name"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                            /></label>
                            <!-- Nachname -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Nachnamen:
                                <input
                                    :id="kunde.Nachname"
                                    type="text"
                                    v-model="kunde.surname"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                            /></label>
                            <!-- Telefon -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Telefon:
                                <input
                                    type="text"
                                    v-model="kunde.phone"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                            <!-- Email -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Email:
                                <input
                                    type="email"
                                    v-model="kunde.email"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                        </div>
                        <!-- Kontaktdaten/-person -->
                        <div class="prose prose-slate prose-sm text-slate-600">
                            <!-- Name -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Kontaktnamen:
                                <input
                                    type="text"
                                    v-model="kunde.contact.name"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                            <!-- Nachname -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Kontaktnachnamen:
                                <input
                                    type="text"
                                    v-model="kunde.contact.surname"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                            <!-- Telefon -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Kontakttelefon:
                                <input
                                    type="text"
                                    v-model="kunde.contact.phone"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                            <!-- Email -->
                            <label
                                class="text-1xl mb-1 block leading-6 text-red-700"
                                >Kontakt-Email:
                                <input
                                    type="email"
                                    v-model="kunde.contact.email"
                                    class="text-blue-500 px-2"
                                    @focusin="
                                        handleCustomerUpdate($event, kunde)
                                    "
                                />
                            </label>
                        </div>
                        <!-- Anchor: ... -->
                        <a
                            class="group inline-flex items-center h-9 rounded-full text-sm font-semibold whitespace-nowrap px-3 focus:outline-none focus:ring-2 bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 focus:ring-slate-500 mt-6"
                            href="#"
                            @click="
                                customersStore.updateCustomer(kunde.id, kunde)
                            "
                        >
                            Update your changed entries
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
                    <!-- Firmenlogo & Firmendetails -->
                    <div
                        class="m-2 shadow-md rounded-lg bg-slate-50 w-full sm:w-[17rem] sm:mb-0 xl:mb-6 xl:w-[19rem]"
                    >
                        <p class="text-1xl text-slate-500 text-center">
                            Firmen-Id :
                            <span class="text-1xl text-red-500">{{
                                kunde.company.companyID
                            }}</span>
                        </p>
                        <!-- Inputs: PLZ, Stadt, Straße, Hasunr. -->
                        <div class="text-1xl text-slate-500 grid">
                            <!-- PLZ -->
                            <label class="text-1xl text-red-500"
                                >PLZ:<input
                                    type="text"
                                    v-model="kunde.company.zipCode"
                                    class="text-blue-500 px-2"
                                    @focus="handleCustomerUpdate($event, kunde)"
                                />
                            </label>
                            <!-- Stadt -->
                            <label class="text-1xl text-red-500">
                                Stadt:
                                <input
                                    type="text"
                                    v-model="kunde.company.city"
                                    class="text-blue-500 px-2"
                                    @focus="handleCustomerUpdate($event, kunde)"
                                />
                            </label>
                            <!-- Straße -->
                            <label class="text-1xl text-red-500">
                                Straße:
                                <input
                                    type="text"
                                    v-model="kunde.company.street"
                                    class="text-blue-500 px-2"
                                    @focus="handleCustomerUpdate($event, kunde)"
                                />
                            </label>
                            <!-- Hausnr. -->
                            <label class="text-1xl text-red-500">
                                Hausnr.:
                                <input
                                    type="text"
                                    v-model="kunde.company.number"
                                    class="text-blue-500 px-2"
                                    @focus="handleCustomerUpdate($event, kunde)"
                                />
                            </label>
                        </div>
                        <!-- Firmenlogo/Image -->
                        <img
                            :src="kunde.company.logo.imageUrl"
                            alt="Company/Firmen Logo"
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
    text-align: right;
    border: 1.25px solid rgba(210, 210, 223, 0.8);
    border-radius: 11px;
    padding: 1rem 0;
    margin: 1rem 0;
}

.customer-list ul li:hover {
    background-color: aliceblue;
}
</style>
