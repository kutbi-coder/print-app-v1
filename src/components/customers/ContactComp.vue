<template>
    <!-- @mouseout="$emit('updateContactData', ContactData)" -->
    <section>
        <h1 class="text-2xl font-bold text-green-500">Kontaktdaten</h1>
        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Name -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Name</label
                >
                <input
                    type="text"
                    v-model="ContactData.name"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                />
            </div>
            <!-- Kontakt-Nachname -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Nachname</label
                >
                <input
                    type="text"
                    v-model="ContactData.surname"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                />
            </div>
            <!-- Kontakt-Telefon -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Telefon</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="ContactData.phone"
                />
            </div>
        </div>

        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Email -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Email</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="ContactData.email"
                />
            </div>
            <!-- Kontakt-WhatsUp-Number -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >WhatsUp Number</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="ContactData.whatsUpNumber"
                />
            </div>
            <!-- Kontakt-Empty -->
            <div class="col-span-2 md:col-span-1 invisible">
                <label class="block text-sm font-medium text-gray-700"
                    >WhatsUp Number</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="ContactData.whatsUpNumber"
                />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import {v4 as uuidv4} from 'uuid';
import {computed, ref, onMounted, onUpdated} from 'vue';
import {CustomersStore} from '../../stores/modules/customersStore';
import {HEADING} from '../../assets/js/.config.js';

const emit = defineEmits(['updateContactData']);

const ContactData = CustomersStore().contactData;
/*
const ContactData = {
  id: '',
  name: '',
  surname: '',
  phone: '',
  email: '',
  whatsUpNumber: '',
}
*/

onMounted(() => {
    ContactData.contactID = uuidv4();
    console.log('%cContactComp mounted ...', HEADING);
});
</script>

<style scoped>
section {
    margin: 1rem 0 !important;
    text-align: left;
}
</style>
