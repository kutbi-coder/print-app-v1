<template>
    <!-- MAIN -->
    <main class="bg-white mt-5 p-5">
        <!-- updateCustomerData: @updateCustomerData="handleUpdate" -->
        <form @submit.prevent="addNewCustomer">
            <CustomerComp />
            <hr />
            <CompanyComp />
            <hr />
            <ContactComp />
            <!---->
            <div data-role="confirm-all-data">
                <button
                    @click=""
                    class="bg-green-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Bestätigen
                </button>
            </div>
        </form>
    </main>
</template>

<script lang="ts">
import {useRouter} from 'vue-router';
import ContactComp from '@/components/customers/ContactComp.vue';
import CustomerComp from '@/components/customers/CustomerComp.vue';
import CompanyComp from '@/components/customers/CompanyComp.vue';
import {useCustomersStore} from '../stores/modules/customersStore';
import {HEADING, WARNING, INFO} from '../assets/js/.config.js';

export default {
    components: {ContactComp, CustomerComp, CompanyComp},
    setup: () => {
        console.log('NewCustomerFormComp setup() ...');
        const CustomersStore = useCustomersStore();
        const router = useRouter();
    },
    methods: {
        addNewCustomer() {
            console.info('%cSubmit ...', INFO);
            this.$router.push('/customers');
        },
    },
};
</script>
