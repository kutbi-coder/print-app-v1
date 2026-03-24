<!-- Customer Main Data -->
<template>
    <!--  @addCustomerData="$emit('addCustomerData', customerData)"-->
    <section class="m-8 p-5" @dblclick="handleData">
        <h2 class="text-green-500 text-2xl">Kundendaten</h2>
        <div data-role="" class="flex justify-between items-end">
            <!-- Name -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Kunde</label
                >
                <input
                    type="text"
                    v-model="customerData.name"
                    class="bg-yellow-50 mt-1 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder="Max"
                />
            </div>
            <!-- Nachname -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Nachname</label
                >
                <input
                    type="text"
                    v-model="customerData.surname"
                    class="bg-yellow-50 mt-1 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder="Mustermann"
                />
            </div>
            <!-- Rolle/Position -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Role</label
                >
                <input
                    type="text"
                    v-model="customerData.role"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder=""
                />
            </div>
        </div>
        <!-- Email | Telefon | Abteilung -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Email -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Email</label
                >
                <input
                    type="email"
                    v-model="customerData.email"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder="Max"
                />
            </div>
            <!-- Telefon -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Telefon</label
                >
                <input
                    type="text"
                    v-model="customerData.phone"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder="Mustermann"
                />
            </div>
            <!-- Abteilung -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Abteilung</label
                >
                <input
                    type="text"
                    v-model="customerData.department"
                    class="bg-yellow-50 mt-1 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    placeholder="Planung & Design | Druck"
                />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import {v4 as uuidv4} from 'uuid';
import {ref, reactive, onMounted, onUpdated} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import {INFO, MOUNTED} from '../../assets/js/.config';

//const customersStore = CustomersStore()
const emit = defineEmits(['addCustomerData']);

const custmRef = ref('Child data ...');

const customerData = reactive({
    customerID: '',
    name: '',
    surname: '',
    phone: '',
    email: '',
    role: '',
    td: new Date().getDate(),
    mnth: new Date().getMonth(),
    year: new Date().getFullYear(),
    createdAt: new Date(),
    department: '',
});

const confirm = () => {
    //console.clear();
    console.log(`Einträge bestätigt von ${customerData.name}!`);
    useCustomersStore().$state.customerData.customerID = uuidv4();
    useCustomersStore().$state.customerData.name = customerData.name;
    useCustomersStore().$state.customerData.surname = customerData.surname;
    useCustomersStore().$state.customerData.phone = customerData.phone;

    console.info(useCustomersStore().$state);
};

/**/
const handleData = () => {
    console.clear();
    console.info('%chandleData(CustomerData): ', INFO);
    //emit('updateCustomerData', data)
    console.table(customerData);
};

// Vue hook
onMounted(() => {
    console.info('%cCustomerComp on mounted ... ', MOUNTED);
    customerData.customerID = uuidv4();

    //customerData.createdAt = new Date()
});

defineExpose({custmRef, customerData});
</script>
<!-- Scoped-Styles-Part -->
<style scoped>
section {
    background-color: inherit;
    margin: 1rem 0;
}

[data-role='customer-details'] {
    margin: 1rem 1.5rem 1.5rem 0;
}

[data-role='customer-details'] > *,
[data-role='customer-entry'] > * {
    min-width: 200px;
}
button {
    margin: 0.5rem 0;
}
</style>
