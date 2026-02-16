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
        <div
            class="file-upload w-105 border border-slate-300 bg-green-100 hover:bg-red-300 rounded p-1 mt-4"
        >
            <h2>File/Logo Upload</h2>
            <input
                id="files"
                type="file"
                ref="fileInput"
                class="file-input"
                @change="handleFileSelect"
                :disabled="isUploading"
                accept="image/jpeg, image/png, image/jpg"
            />
            <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
            <p v-if="selectedFile" class="file-info">
                Selected: {{ selectedFile.name }} ({{
                    (selectedFile.size / 1024).toFixed(2)
                }}
                KB)
            </p>
            <button
                @click="uploadFile"
                :disabled="!selectedFile || isUploading"
                class="upload-btn"
            >
                {{ isUploading ? 'Uploading...' : 'Upload File' }}
            </button>
            <p v-if="uploadSuccess" class="success">
                File uploaded successfully!
            </p>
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
import axios from 'axios';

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
            logo: {
                image: '',
                imageUrl: '',
            },
        });
        const fileInput: any = ref(null);
        const selectedFile: any = ref(null);
        const errorMessage = ref(''); // To display validation errors
        const isUploading = ref(false); // Loading state
        const uploadSuccess = ref(false); // Success state

        const handleFileSelect = () => {
            //console.clear();
            const files = fileInput.value.files;
            if (files.length === 0) return;

            const file = files[0];
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            const maxSize = 5 * 1024 * 1024; // 5MB

            // Validate file type
            if (!allowedTypes.includes(file.type)) {
                errorMessage.value =
                    'Only JPG, JPEG, and PNG files are allowed.';
                selectedFile.value = null;
                return;
            }

            // Validate file size
            if (file.size > maxSize) {
                errorMessage.value = 'File size must be less than 5MB.';
                selectedFile.value = null;
                return;
            }

            // Validation passed
            errorMessage.value = '';
            selectedFile.value = file;
            console.log('Valid file selected:', selectedFile.value);

            /*
            if(files.length > 0){
                selectedFile.value = files
                console.log('Selected file:', selectedFile.value)
            }*/
        };
        /**
         * Packing Files with FormData
         */
        const createFormData = () => {
            if (!selectedFile.value) return null;

            const formData = new FormData();
            formData.append('file', selectedFile.value);
            // (Optional) Append extra data (e.g., user ID, file description)
            //formData.append('uploadedBy', 'Vue User');
            //formData.append('description', 'Profile picture');
            return formData;
        };

        const uploadFile = async () => {
            if (!selectedFile.value) {
                errorMessage.value = 'No file selected.';
                return;
            }

            const formData = createFormData();
            if (!formData) return;

            isUploading.value = true;
            errorMessage.value = '';
            uploadSuccess.value = false;

            try {
                // Replace with your backend URL ||
                const response = await axios.post(
                    'http://localhost:5155/public/uploads/',
                    formData,
                    {
                        /*
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                         Optional: Track upload progress
                        onUploadProgress: (progressEvent: any) => {
                            const percent = Math.round(
                                (progressEvent.loaded * 100) /
                                    progressEvent.total,
                            );
                            console.log(
                                `Upload progress: ${percent}%`,
                                formData,
                            );
                        },*/
                    },
                );
                console.log('Response:', response.data);
                /**/
                if (response.status === 200) {
                    uploadSuccess.value = true;
                    console.log('File uploaded successfully:', response.data);
                }
            } catch (err: any) {
                errorMessage.value = `Upload failed: ${err.message}`;
                console.error('Upload error:', err);
            } finally {
                isUploading.value = false;
            }
        };

        return {
            companyStore,
            companyData,
            handleFileSelect,
            createFormData,
            uploadFile,
            fileInput,
            selectedFile,
            errorMessage,
            isUploading,
            uploadSuccess,
        };
    },
    data() {
        return {
            name: 'CompanyData',
            previewImage: {},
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
        xy() {},
        uploadImage(e) {
            console.clear();
            /*const image = e.target.files[0];
            const reader = new FileReader()
            reader.readAsDataURL(image)
            reader.onload = e => {
                try{
                   this.previewImage = e.target.result
                    console.log(this.previewImage)
                }catch(err){
                    console.error('%cERROR ' + err, ERROR)
                }

            }


            this.companyData.logo.image = file.name;
            this.companyData.logo.imageUrl =
                'src/assets/images/company_logos/' + file.name;
            */

            const files = this.fileInput.value.files;
            if (files.length === 0) return;

            if (files.length > 0) {
                this.selectedFile.value = files[0];
                console.log('companyData: ', this.selectedFile.value);

                const formData = new FormData();
                formData.append('logo', this.selectedFile.value);
            }
        },
    },
    mounted() {
        console.info('%cCompanyComp mounted ...', MOUNTED);
        this.companyData.companyID = uuidv4();
    },
};
</script>

<style scoped>
.file-upload {
    max-width: 500px;
    margin: 2rem auto;
    padding: 2rem;
    border: 1px solid #ddd;
    border-radius: 8px;
}
.error {
    color: #dc3545;
}
.file-info {
    color: #28a745;
}
.upload-btn {
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    background: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}
.upload-btn:disabled {
    background: #6c757d;
    cursor: not-allowed;
}
.success {
    color: #28a745;
    font-weight: bold;
}

input#files {
    color: crimson;
    background-color: azure;
    padding: 5px;
    font-weight: 900;
    margin: 3px 0;
}
input#files:hover,
label:hover {
    display: block;
    color: crimson;
    background-color: silver;
    cursor: pointer;
}
</style>
