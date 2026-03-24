<!-- Template-Part -->
<template>
    <!-- MAIN -->
    <main class="bg-white mt-5 p-5">
        <!-- addNewCustomer -->
        <form @submit.prevent="addNewCustomer">
            <CustomerComp ref="custmItems" />
            <hr />
            <CompanyComp ref="compItems" />
            <hr />
            <ContactComp ref="contItems" />
            <!---->
            <div data-role="confirm-all-data content-end mr-3">
                <button
                    class="bg-green-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Bestätigen
                </button>
            </div>
        </form>
    </main>
</template>
<!-- Script-Part -->
<script lang="ts">
import {useRouter} from 'vue-router';
import ContactComp from '@/components/customers/ContactComp.vue';
import CustomerComp from '@/components/customers/CustomerComp.vue';
import CompanyComp from '@/components/customers/CompanyComp.vue';
import {useCustomersStore} from '../stores/modules/customersStore';
import {HEADING, WARNING, INFO, ERROR} from '../assets/js/.config.js';
import {reactive, ref, useTemplateRef} from 'vue';
import {CustomersStore} from '../../../storage_mongodb/src/stores/modules/customersStore';

export default {
    components: {ContactComp, CustomerComp, CompanyComp},
    setup: () => {
        console.clear();
        console.log('%cNewCustomerFormComp setup() ...', HEADING);
        const CustomersStore = useCustomersStore();

        const customerRefs = useTemplateRef('custmItems');
        const companyRefs = useTemplateRef('compItems');
        const contactRefs = useTemplateRef('contItems');
        const router = useRouter();
        const data = reactive({
            name: '',
            surname: '',
            phone: '',
            email: '',
            role: '',
            createdAt: new Date(),
            department: '',
            company: {
                companyName: '',
                address: '',
                zipCode: 0,
                city: '',
                street: '',
                number: '',
                webpage: '',
                logo: {
                    blob: Blob,
                    url: '',
                    name: '',
                    type: '',
                    lastModified: 0,
                    lastModifiedDate: Date,
                    size: 0,
                },
            },
            contact: {
                id: '',
                name: '',
                surname: '',
                phone: '',
                email: '',
                whatsUpNumber: '',
                position: '',
            },
        });

        return {CustomersStore, data, customerRefs, companyRefs, contactRefs};
    },
    data() {
        return {
            newkunde: {},
        };
    },
    mounted() {
        console.info('%cNewCustomerFormView mounted ...', INFO);
        console.log('Child-Refs:', this.$refs);
    },
    methods: {
        addNewCustomer() {
            //console.clear();
            console.info('%caddNewCustomer -> Submit ...', INFO);

            try {
                if (
                    this.$refs.custmItems &&
                    this.$refs.compItems &&
                    this.$refs.contItems
                ) {
                    console.log('%cNewKunde: ', INFO, this.newkunde, this.data);
                    /*
                    console.log(
                        'custmChild-Data:',
                        this.$refs.custmItems['customerData'],
                        this.$refs.compItems['companyData'],
                        this.$refs.contItems['contactData'],
                    );
                    */
                    this.data = this.$refs.custmItems['customerData'];
                    this.data.company = this.$refs.compItems['companyData'];
                    this.data.contact = this.$refs.contItems['contactData'];

                    this.CustomersStore.addCustomer(this.data);
                }
            } catch (err) {
                console.error('%cERROR: ' + err, ERROR);
            }
            console.log('%cNewKunde: ', HEADING, this.data);
            //this.$router.push('/customers');
        },
    },
};
</script>
<!-- Scoped-Styles-Part -->
<style scoped></style>
