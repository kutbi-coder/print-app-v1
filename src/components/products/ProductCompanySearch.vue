<!-- Template-Part -->
<template>
    <!-- @mouseout="$emit('updateContactData', ContactData)" -->
    <section class="pb-5" @mouseout="handleData">
        <h1 class="text-2xl font-bold text-green-500">Kundendaten</h1>
        <!-- Kontaktdaten(Name, Nachname und Telefon): Falls abweichend, bitte ausfüllen! -->
        <div data-role="" class="flex justify-between items-end pt-3">
            <!-- Kunden-Name: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-xl font-medium text-blue-500"
                    >Kunden-/Kontaktname</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="CustomerSearchData.customerSearchName"
                />
                <!-- Suchfeld Name
                <p class="text-sm text-red-300">{{ contactData.name }}</p>
                -->
            </div>
            <!-- Firmenname:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-xl font-medium text-blue-500"
                    >Firmenname</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="CustomerSearchData.companySearchName"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.surname }}</p>
                -->
            </div>
            <!-- Kunden- oder Firmen-Id:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-xl font-medium text-blue-500"
                    >Kunden-Id || Firmen-Id
                </label>
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="CustomerSearchData.searchId"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.phone }}</p>
                -->
            </div>
        </div>
        <!-- Kundentreffer anzeigen -->
        <div v-show="loading">
            <h2>Kunden-/Kontaktdaten:</h2>
            <ul class="inline-flex text-gray-500 italic">
                <h3 class="">Kunde:</h3>
                <li class="text-red-500 mx-3">
                    {{ kundenData.name }} {{ kundenData.surname }}
                </li>
                <li>Id: {{ kundenData.id }}</li>
            </ul>
            <ul class="flex text-gray-500 italic">
                <h3>Kontakt:</h3>
                <li
                    v-for="item in kundenData.contact"
                    class="inline-block mx-3"
                >
                    {{ item }}
                </li>
            </ul>
            <h4>Firmendaten:</h4>
            <ul class="flex text-gray-500 italic">
                <li class="inline-block mx-3">
                    Firma: {{ kundenData.company.companyName }}
                </li>
                <li class="inline-block mx-3">
                    Firmen-Id: {{ kundenData.company.companyID }}
                </li>
            </ul>
        </div>
    </section>
</template>
<!-- Script-Part -->
<script lang="js">
import {computed, reactive, ref, onMounted, onUpdated, defineEmits} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import {
    HEADING,
    INFO,
    MOUNTED,
    UPDATED,
    UNMOUNTED,
    WARNING,
} from '../../assets/js/.config.js';

export default {
    props: ['filter'],
    emits: ['updateContactData'],
    setup(props, ctx) {
        //console.info('%cProductCompanySearch setup ...', INFO);
        const customersStore = useCustomersStore();
        customersStore.fetchCustomers();

        const CustomerSearchData = reactive({
            searchId: '',
            customerId: '',
            customerName: '',
            customerSearchName: '',
            companyId: '',
            companyName: '',
            companySearchName: '',
        });

        return {
            customersStore,
            CustomerSearchData,
        };
    },
    data() {
        return {
            name: 'ProductCompanySearch',
            kunden: [],
            kunde: {},
            loading: false,
            visible: false,
            id: 'Default-Id',
            prom: null,
            kundenData: {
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
        //console.clear(); this.CustomerSearchData,
        this.visible = true;
        const customers = JSON.parse(
            JSON.stringify(this.customersStore.$state),
        );
        this.kunden = customers;
        /*
        console.log(
            '%cProductCompanySearch mounted ...',
            MOUNTED,
            'kunden(fetched proxy):',
            this.kunden,
            'customers(fetched object)',
            customers,
        );
        */
    },
    updated() {
        //console.clear();
        /*
        console.log(
            '%cProductCompanySearch updated ... ',
            UPDATED,
            this.CustomerSearchData,
        );*/
    },
    unmounted() {
        console.log(
            '%cProductCompanySearch unmounted ... ',
            UNMOUNTED,
            this.CustomerSearchData,
            this.kunde,
        );
    },
    methods: {
        handleData() {
            //console.clear();
            //console.info('%cProductCustomerSearch - handleData:', INFO);

            // Get/Store Customer Data
            this.setCustomerValues();
            this.$emit('updateContactData', this.CustomerSearchData);
        },
        updateContactData() {
            console.info('%cupdateContactData - handleData:', INFO, form);
            emit('updateContactData', this.CustomerSearchData);
        },
        setCustomerValues() {
            //console.clear();
            let companySearchName = this.CustomerSearchData.companySearchName;
            let customerSearchName = this.CustomerSearchData.customerSearchName;
            let searchId = this.CustomerSearchData.searchId;
            //console.info('%csetCustomerValues():', INFO, this.kunden);

            /**/
            for (let i = 0; i < this.kunden.kunden.length; i++) {
                if (
                    this.kunden.kunden[i].name === customerSearchName ||
                    this.kunden.kunden[i].contact.name === customerSearchName
                ) {
                    'FOUND! ' + customerSearchName;
                    this.kundenData = {...this.kunden.kunden[i]};
                    this.loading = true;
                }

                if (
                    this.kunden.kunden[i].company.companyName ===
                    companySearchName
                ) {
                    //console.clear();
                    //console.log('FOUND! ' + companySearchName);
                    this.kundenData = {...this.kunden.kunden[i]};
                    this.loading = true;
                }

                if (
                    this.kunden.kunden[i].id === searchId ||
                    this.kunden.kunden[i].company.companyID === searchId
                ) {
                    //console.clear();
                    //console.log('%cFOUND! ' + searchId, INFO);
                    this.kundenData = {...this.kunden.kunden[i]};
                    this.loading = true;
                }

                if (
                    customerSearchName === '' &&
                    companySearchName === '' &&
                    searchId === ''
                ) {
                    //console.clear();
                    this.loading = false;
                    console.info(
                        '%cBitte wählen Sie einen Kunden aus!',
                        WARNING,
                    );
                }
            }
            /** Storing the search data */
            if (this.kundenData) {
                this.CustomerSearchData.companyId =
                    this.kundenData.company.companyID;
                this.CustomerSearchData.companyName =
                    this.kundenData.company.companyName;
                this.CustomerSearchData.customerId = this.kundenData.id;
                this.CustomerSearchData.customerName =
                    this.kundenData.contact.name +
                    ' ' +
                    this.kundenData.contact.surname;
                /*
                console.log(
                    'kundenData: ',
                    this.kundenData,
                    this.CustomerSearchData,
                );
                */
            } else {
                this.loading = false;
            }

            //return this.kundenData;
        },
    },
};
</script>
<!-- Scoped-Styles-Part -->
<style scoped>
section {
    margin: 0 !important;
    text-align: left;
}
</style>
