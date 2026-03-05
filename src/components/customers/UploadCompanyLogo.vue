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
                />
                <input
                    @change="handleImage"
                    class="custom-input hover:cursor-pointer"
                    type="file"
                    accept="image/*"
                />
            </div>
            <div class="m-1" style="text-align: center" v-if="uploadSuccess">
                <h3 class="text-green-500 text-2xl">
                    Uploaded Image to the server
                </h3>
                <img :src="remoteUrl" alt="" class="w-96" />
            </div>
        </div>
    </div>
</template>

<script lang="js">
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
    setup() {
        const companyStore = useCustomersStore();
        const companyLogo = {
            name: '',
            blob: Blob,
            remoteUrl: '',
        };

        return {companyStore, companyLogo};
    },
    data() {
        return {
            name: 'CompanyData',
            file: '',
            previewImage: {},
            uploadSuccess: false,
            isUploading: false,
            image: '',
            remoteUrl: '',
            imageData: {
                blob: Blob,
                remoteUrl: '',
                imageName: '',
            },
        };
    },
    methods: {
        handleImage(e) {
            //console.clear();
            const selectedImage = (this.companyLogo.blob = e.target.files[0]);
            this.companyLogo.name = selectedImage.name;
            /*
            console.info(
                '%cselectedImage:',
                INFO,
                selectedImage,
                this.imageName,
            );
            */
            this.createBase64Image(selectedImage);
        },
        createBase64Image(fileObject) {
            const reader = new FileReader();

            reader.onload = (e) => {
                this.image = e.target.result;
                this.uploadImage();
            };
            //console.info('%cfileObject:', INFO, fileObject);
            reader.readAsDataURL(fileObject);
        },
        uploadImage() {
            const {image} = this;

            axios
                .post('http://127.0.0.1:5156/uploads', {image})
                .then((response) => {
                    this.remoteUrl = response.data.url;
                    //this.companyLogo.name = response.data.imageName;
                    this.uploadSuccess = true;
                })
                .catch((err) => {
                    return new ERROR(err.message);
                });
        },
    },
};
</script>

<style scoped>
.container {
    display: grid;
    justify-content: center;
}
</style>
