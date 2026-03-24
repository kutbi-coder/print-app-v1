<!-- Template-Part -->
<template>
    <!-- Upload Company-Logo -->
    <div
        class="grid border border-slate-300 bg-green-100 hover:bg-red-300 rounded my-5"
    >
        <h2>File/Logo Upload</h2>
        <div class="container my-1 mx-10">
            <div class="card bg-white w-96 text-center">
                <!---->
                <img
                    :src="image"
                    alt="Upload your company logo!"
                    style="color: crimson; font-size: 14pt"
                    v-if="isUploading"
                />
                <input
                    @change="handleImage"
                    class="custom-input hover:cursor-pointer"
                    type="file"
                    accept="image/*"
                />
            </div>
            <div class="m-1" style="text-align: center" v-if="uploadSuccess">
                <h3 class="text-green-500 text-2xl" @click="this.notifyParent">
                    Uploaded Image to the server
                </h3>
                <img :src="remoteUrl" alt="" class="w-96" />
            </div>
        </div>
    </div>
</template>
<!-- Script-Part -->
<script lang="js">
import {defineEmits} from 'vue';
import {
    ERROR,
    HEADING,
    INFO,
    SUCCESS,
    WARNING,
    HINWEIS,
    MOUNTED,
} from '../../assets/js/.config.js';
import {useCustomersStore} from '../../stores/modules/customersStore';
import axios from 'axios';

export default {
    emits: ['setLogoData'],
    setup() {
        const companyStore = useCustomersStore();

        function notifyParent() {
            this.$emit('setLogoData', this.imageData);
        }
        return {companyStore, notifyParent};
    },
    data() {
        return {
            name: 'UploadCompanyLogo',
            file: '',
            previewImage: {},
            uploadSuccess: false,
            isUploading: false,
            image: '',
            remoteUrl: '',
            imageData: {
                blob: Blob,
                url: this.remoteUrl,
                name: '',
                type: '',
                lastModified: 0,
                lastModifiedDate: Date,
                size: 0,
            },
        };
    },
    methods: {
        handleImage(e) {
            //console.clear();
            const selectedImage = (this.imageData.blob = e.target.files[0]);
            this.imageData.name = selectedImage.name;
            this.createBase64Image(selectedImage);
        },
        createBase64Image(fileObject) {
            const reader = new FileReader();
            console.info('%cfileObject:', INFO, fileObject, reader);
            this.imageData.name = fileObject.name;
            this.imageData.type = fileObject.type;
            this.imageData.size = fileObject.size;
            this.imageData.lastModified = fileObject.lastModified;
            this.imageData.lastModifiedDate = fileObject.lastModifiedDate;

            reader.onload = (e) => {
                this.image = this.imageData.blob = e.target.result;
                this.isUploading = true;
                this.uploadImage(this.imageData);
            };

            reader.readAsDataURL(fileObject);
        },
        uploadImage(data) {
            const image = data;
            image.name = data.name.slice(0, -4);

            console.info('%cimageData:', INFO, this.imageData);
            // Zeigt 1 Sekunde das Logo an
            setTimeout(() => {
                this.isUploading = false;
            }, 3000);

            // Uploaded image
            setTimeout(() => {
                /* POST ImageData with Axios */
                axios
                    .post('http://127.0.0.1:5156/uploads', image)
                    .then((response) => {
                        this.remoteUrl = this.imageData.url = response.data.url;
                        this.uploadSuccess = true;
                        this.imageData = image;
                        this.notifyParent();
                    })
                    .catch((err) => {
                        return new ERROR(err.message);
                    });
            }, 5000);
        },
        uploadedLogoData(event) {
            this.$emit('updateLogoData', this.imageData);
        },
    },
};
</script>
<!-- Scoped-Styles-Part -->
<style scoped>
.container {
    display: grid;
    justify-content: center;
}
</style>
