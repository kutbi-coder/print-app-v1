<template>
    <!-- @mouseout="$emit('updateContactData', ContactData)" -->
    <section class="pb-5" @dblclick="handleData">
        <h1 class="text-2xl font-bold text-green-500">Kontaktdaten</h1>
        <!-- Kontaktdaten(Name, Nachname und Telefon): Falls abweichend, bitte ausfüllen! -->
        <div data-role="" class="flex justify-between items-end pt-3">
            <!-- Kontakt-Name: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-xl font-medium text-blue-500"
                    >Kontaktname</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="CustomerSearchData.contactname"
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
                    v-model="CustomerSearchData.companyname"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.surname }}</p>
                -->
            </div>
            <!-- Kontakt-Id:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-xl font-medium text-blue-500"
                    >Kontakt-Id || Firmen-Id
                </label>
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="CustomerSearchData.id"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.phone }}</p>
                -->
            </div>
        </div>
    </section>
</template>

<script lang="js">
import {v4 as uuidv4} from 'uuid';
import {computed, reactive, ref, onMounted, onUpdated, defineEmits} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import {useOrderStore} from '../../stores/modules/orderStore';
import {HEADING, INFO, MOUNTED} from '../../assets/js/.config.js';

/**/

//const emit = defineEmits(['updateContactData']);

export default {
    props: ['filter'],
    setup(props, ctx) {
        const ContactStore = useCustomersStore();
        ContactStore.fetchCustomers();
        /**/
        const CustomerSearchData = reactive({
            id: '',
            contactname: '',
            companyname: '',
        });

        const OrderStore = useOrderStore();

        return {
            ContactStore,
            CustomerSearchData,
            OrderStore,
        };
    },
    data() {
        return {
            name: 'ProductCompanySearch',
        };
    },
    mounted() {
        console.clear();
        console.log(
            '%cProductCompanySearch mounted ...',
            MOUNTED,
            this.CustomerSearchData,
        );
    },
    updated() {
        /*
        console.log(
            'ProductCustomerSearch(updated): ',
            this.CustomerSearchData,
        );
        */
    },
    methods: {
        handleData() {
            //console.clear();
            console.info('%cProductCustomerSearch - handleData:', INFO);
            /* Is still empty - not added to orderStore
            console.info(
                '%cData(OrderStore): ',
                'color:darkblue;font-size:11pt;font-weight:bold;',
                this.OrderStore.$state.data,
            );
            */
            console.table(this.CustomerSearchData);
            return this.CustomerSearchData;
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
