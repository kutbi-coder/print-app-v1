<template>
    <!-- @mouseout="$emit('updateContactData', ContactData)" -->
    <section>
        <h1 class="text-2xl font-bold text-green-500">Kontaktdaten</h1>
        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Name: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Name</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactName"
                />
                <p class="text-sm text-red-300">{{ contactName }}</p>
            </div>

            <!-- Kontakt-Nachname:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Nachname</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactSurname"
                />
                <p class="text-sm text-red-300">{{ contactSurname }}</p>
            </div>

            <!-- Kontakt-Telefon:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Telefon</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactTelefon"
                />
                <p class="text-sm text-red-300">{{ contactTelefon }}</p>
            </div>
        </div>

        <!-- -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Email -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Email</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactEmail"
                />
                <p class="text-sm text-red-300">{{ contactEmail }}</p>
            </div>

            <!-- Kontakt-WhatsUp-Number: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >WhatsUp Number</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactWhatsUpNumber"
                />
                <p class="text-sm text-red-300">{{ contactWhatsUpNumber }}</p>
            </div>

            <!-- Kontakt-Empty -->
            <div class="col-span-2 md:col-span-1 invisible">
                <label class="block text-sm font-medium text-gray-700"
                    >Position</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactPosition"
                />
                <p class="text-sm text-red-300">{{ contactPosition }}</p>
            </div>
        </div>
    </section>
</template>

<script lang="ts">
import {v4 as uuidv4} from 'uuid';
import {computed, ref, onMounted, onUpdated, defineEmits} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import {HEADING} from '../../assets/js/.config.js';

/**/
const ContactData = {
    id: '',
    name: '',
    surname: '',
    phone: '',
    email: '',
    whatsUpNumber: '',
};

//const emit = defineEmits(['updateContactData']);

export default {
    props: ['filter'],
    setup(props, ctx) {
        const ContactStore = useCustomersStore();
        ContactStore.fetchCustomers();
        /**/
        const contactName = ref('');
        const contactSurname = ref('');
        const contactTelefon = ref('');
        const contactEmail = ref('');
        const contactWhatsUpNumber = ref('');
        const contactPosition = ref('');

        return {
            ContactStore,
            contactName,
            contactSurname,
            contactTelefon,
            contactEmail,
            contactWhatsUpNumber,
            contactPosition,
        };
    },
    data() {
        return {
            name: 'ContactData',
            kunden: [],
            contact: {
                name: this.contactName,
                surname: this.contactSurname,
                phone: this.contactTelefon,
                email: '',
                whatupNumber: '',
            },
        };
    },
    mounted() {
        console.log('%cContactComp mounted ...', HEADING);
        console.log('kunden(mounted): ', this.contact, this.kunden);
    },
    updated() {
        console.log('kunden(updated): ', this.contact, this.kunden);
    },
};
</script>

<style scoped>
section {
    margin: 1rem 0 !important;
    text-align: left;
}
</style>
