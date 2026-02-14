<template>
    <!-- @mouseout="$emit('updateCompanyData', companyData)" -->
    <section class="m-1 p-5" @dblclick="handleData">
        <h2 class="text-green-500 text-2xl">Firmendaten</h2>
        <!-- Name, Phone, Email -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Company-Name -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Firmenname</label
                >
                <input
                    type="text"
                    v-model="companyData.companyName"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                />
            </div>
            <!-- Company-Telefon -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Telefon</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.phone"
                />
            </div>
            <!-- Company-Email -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Email</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.email"
                />
            </div>
        </div>
        <!-- Address-Part I -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Company-Country -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Country/Land</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.country"
                />
            </div>
            <!-- Company-ZipCode(PLZ) -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >PLZ</label
                >
                <input
                    type="number"
                    v-model="companyData.plz"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                />
            </div>
            <!-- Company-City -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >City/Stadt</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.city"
                />
            </div>
        </div>
        <!-- AAddress-Part II -->
        <div data-role="" class="flex justify-between items-end">
            <!-- Company-Street -->
            <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Street/Straße</label
                >
                <input
                    type="text"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.street"
                />
            </div>
            <!-- Number -->
            <div>
                <label class="block text-sm font-medium text-gray-700"
                    >Number</label
                >
                <input
                    type="number"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.number"
                />
            </div>
            <!-- Webpage-->
            <div>
                <label class="block text-sm font-medium text-gray-700"
                    >Webpage</label
                >
                <input
                    type="url"
                    class="bg-yellow-50 block border border-gray-300 rounded-md p-1 focus:ring-vue-green focus:border-vue-green"
                    v-model="companyData.webpage"
                />
            </div>
        </div>
    </section>
</template>

<script lang="ts">
import {v4 as uuidv4} from 'uuid';
import {
    ERROR,
    HEADING,
    INFO,
    SUCCESS,
    WARNING,
    HINWEIS,
    MOUNTED,
} from '../../assets/js/.config.js';
import {ref, reactive, onMounted} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';

export default {
    emits: ['updateCompanyData'],
    setup(props, ctx) {
        ctx.emit('updateCompanyData');
        const companyStore = useCustomersStore();
        const companyData = reactive({
            companyID: '',
            companyName: '',
            phone: '',
            email: '',
            country: 'Germany',
            plz: '',
            city: 'Berlin',
            street: '',
            number: '',
            createdAt: new Date(),
            webpage: '',
        });

        //defineExpose({companyData});
        return {companyStore, companyData};
    },
    data() {
        return {
            name: 'CompanyData',
        };
    },
    components: {},
    methods: {
        setDetails() {
            console.log('CompanyData Details:', this.companyData);
        },
        handleData() {
            //console.clear();
            console.info('%chandleData(company):', INFO);
            console.table(this.companyData);
        },
    },
    mounted() {
        console.info('%cCompanyComp mounted ...', MOUNTED);
        this.companyData.companyID = uuidv4();
    },
};
</script>

<style scoped></style>
