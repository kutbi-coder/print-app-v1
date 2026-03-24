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
        <!-- Address-Part II -->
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
        <!-- Upload Company-Logo -->
        <UploadCompanyLogo class="child" @setLogoData="getLogoData" />
    </section>
</template>

<script lang="js">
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
import UploadCompanyLogo from './UploadCompanyLogo.vue';
import {ref, reactive, onMounted} from 'vue';
import {useCustomersStore} from '../../stores/modules/customersStore';
import axios from 'axios';

export default {
    emits: ['updateCompanyData', 'updateLogoData'],
    components: {UploadCompanyLogo},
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
            logo: {
                blob: Blob,
                name: 'business-logo.jpg',
                url: 'src/assets/images/company_logos/business-logo.jpg',
                type: '',
                lastModified: null,
                lastModifiedDate: null,
                size: 0,
            },
        });
        const fileInput = ref(null);

        return {
            companyStore,
            companyData,
            fileInput,
        };
    },
    data() {
        return {
            name: 'CompanyData',
        };
    },
    methods: {
        handleData() {
            console.clear();
            console.info('%chandleData(CompanyData): ', INFO);
            //this.companyData.logo = UploadCompanyLogo.data().imageData;
            console.table(this.companyData);
        },
        getLogoData(uploadedLogoData) {
            this.companyData.logo = uploadedLogoData;
            console.table(this.companyData.logo);
            alert('Uploaded data: ' + uploadedLogoData);
        },
    },
    mounted() {
        console.info('%cCompanyComp mounted ...', MOUNTED);
        this.companyData.companyID = uuidv4();
    },
    updated() {
        this.companyStore = this.companyData;

        /*
        console.info(
            '%cupdated CompanyComp',
            WARNING,
            this.companyStore,
            this.companyData,
            UploadCompanyLogo.data().imageData,
        );
        */
    },
};
</script>

<!-- Styling scoped -->
<style scoped>
* {
    font-family: Arial, Helvetica, sans-serif;
}
body {
    background: #d8dddb;
}

.bg-white {
    background: #fff;
}
.card {
    height: 10rem;
    width: 20rem;
    border-radius: 10px;
    padding: 20px;
    text-align: center;
}
img {
    width: 7rem;
}
</style>
