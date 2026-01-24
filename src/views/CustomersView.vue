<script setup lang="ts">
import {ref, computed, onMounted} from 'vue';
import {v4 as uuidv4} from 'uuid';
import {Url} from 'url';
/* Import Customer Store & Components */
import {CustomersStore} from '../stores/modules/customersStore';
import CustomerComp from '../components/customers/CustomerComp.vue';
import CompanyComp from '../components/customers/CompanyComp.vue';
import ContactComp from '../components/customers/ContactComp.vue';

//const emit = defineEmits(['updateCustomerData', 'submit'])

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
}

const customerStore = CustomersStore();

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
};

onMounted(() => {
    //console.clear();
    console.log(
        'CustomersView mounted(customersStore.$state)',
        customerStore.$state,
    ); // Proxy Object
    /*
    customerStore.setCustomerData({
        companyID: 'Wather_001',
        name: 'Walther',
        surname: 'Mathau',
    });
    customerStore.$state.companyData.companyName =
        'Walther Mathau Co-Operation';
    */
});

const handleUpdate = (data: any) => {
    console.clear();
    console.info('handleUpdate ...', data);
};
</script>

<template>
    <!-- HEADER -->
    <header>
        <h1>Customers</h1>
        <h2>Kundendatenbank</h2>
        <h3>Verwaltung der Kunden und Aufträge</h3>
        <p>MongoDB erledigt das für dich</p>
    </header>
    <!-- MAIN -->
    <main class="bg-white mt-5 p-5">
        <!-- updateCustomerData: @updateCustomerData="handleUpdate" -->
        <CustomerComp />
        <hr />
        <CompanyComp />
        <hr />
        <ContactComp />
        <!---->
        <div data-role="confirm-all-data">
            <button
                @click="handleUpdate({msg: 'Here i am!'})"
                class="bg-green-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Bestätigen
            </button>
        </div>
    </main>
</template>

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
</style>
