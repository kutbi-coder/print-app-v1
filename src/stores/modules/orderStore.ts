import { defineStore } from 'pinia';

export const useOrderStore = defineStore('orders', {
    state: () => ({
        order_id: '',
        customer_id: '',
        company_id: '',
        data: {},
    }),
    getters: {},
    actions: {
        addOrder(data: any) {
            console.info('Order(data, id): ', this.data, this.order_id, data);
        },
    },
});
