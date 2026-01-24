import { defineStore } from 'pinia';
import { computed, ref } from 'vue/dist/vue.js';

interface CVSData {
    employeeJpeg: any;
    customerJpeg: any;
    skizzeJpeg: any;
}

export const CVSStore = defineStore('cvsdata', {
    state: (): CVSData => {
        return {
            employeeJpeg: '',
            customerJpeg: '',
            skizzeJpeg: '',
        };
    },
    getters: {},
    actions: {},
});
