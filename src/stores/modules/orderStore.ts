import { defineStore } from 'pinia';

/*
interface Item {
    customer: {
        contactId: String,
        contactName: String,
        companyId: String,
        companyName: String,
    }
}
*/

export const useOrderStore = defineStore('orders', {
    state: () => ({
        order_id: '',
        customer_id: '',
        company_id: '',
        data: [],
    }),
    getters: {},
    actions: {
        addOrder(item: never) {
            //console.clear();
            // An expected type using type assertions
            if (typeof item === 'object') {
                this.data.push(item);
            } else if (typeof item === 'string') {
                alert('NEVER');
            }
            console.info('Order(data, id): ', this.data);
            return 0;
        },
    },
});
