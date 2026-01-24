import { defineStore } from 'pinia';

//import { computed, ref } from 'vue/dist/vue.js';

interface orderData {
    order_id: String;
    customer_id: String;
    company_id: String;
    data: any;
}

export const orderStore = defineStore('orderData', {
    state: (): orderData => {
        return {
            order_id: '',
            customer_id: '',
            company_id: '',
            data: {},
        };
    },
    getters: {},
    actions: {},
});
