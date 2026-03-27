<template>
    <!-- @mouseout="$emit('updateContactData', ContactData)" -->
    <section class="m-1 p-5" @dblclick="handleData">
        <h1 class="text-2xl font-bold text-green-500">Kontaktdaten</h1>
        <!-- Kontaktdaten(Name, Nachname und Telefon): Falls abweichend, bitte ausfüllen! -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Name: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Name</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.name"
                />
                <!-- Suchfeld Name
                <p class="text-sm text-red-300">{{ contactData.name }}</p>
                -->
            </div>
            <!-- Kontakt-Nachname:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Nachname</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.surname"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.surname }}</p>
                -->
            </div>
            <!-- Kontakt-Telefon:  -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Telefon</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.phone"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.phone }}</p>
                -->
            </div>
        </div>
        <!-- Kontaktdaten(Email, WhatsupNummer und Position): Falls abweichend, bitte ausfüllen! -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Kontakt-Email -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Email</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.email"
                />
                <!--<p class="text-sm text-red-300">{{ contactData.email }}</p>-->
            </div>
            <!-- Kontakt-WhatsUp-Number: -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >WhatsUp Number</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.whatsUpNumber"
                />
                <!--
                <p class="text-sm text-red-300">
                    {{ contactData.whatsUpNumber }}
                </p>
                -->
            </div>
            <!-- Kontakt-Position/-Role -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Position/Rolle</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="contactData.position"
                    placeholder="Print"
                />
                <!--
                <p class="text-sm text-red-300">{{ contactData.position }}</p>
                -->
            </div>
        </div>
    </section>
</template>

<script lang="ts">
import {v4 as uuidv4} from 'uuid';
import {computed, reactive, ref, onMounted, onUpdated, defineEmits} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import {HEADING, INFO, MOUNTED} from '../../assets/js/.config.js';

/**/

//const emit = defineEmits(['updateContactData']);

export default {
    props: ['filter'],
    setup(props, ctx) {
        const ContactStore = useCustomersStore();
        ContactStore.fetchCustomers();
        /**/
        const contactData = reactive({
            id: '',
            name: '',
            surname: '',
            phone: '',
            email: '',
            whatsUpNumber: '',
            position: '',
        });

        return {
            ContactStore,
            contactData,
        };
    },
    data() {
        return {
            name: 'ContactData',
        };
    },
    mounted() {
        console.log('%cContactComp mounted ...', MOUNTED);
        this.contactData.id = uuidv4();
        //console.log('kunden(mounted): ', this.ContactData);
    },
    updated() {
        //console.log('kunden(updated): ', this.contactData);
    },
    methods: {
        handleData() {
            //console.clear();
            console.info('%chandleData(contact):', INFO);
            console.table(this.contactData);
        },
    },
};
</script>

<style scoped>
section {
    margin: 1rem 0 !important;
    text-align: left;
}
</style>
