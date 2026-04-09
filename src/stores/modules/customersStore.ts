/**
 * Customers Data Store
 */
import { defineStore } from 'pinia';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';

import {
	ERROR,
	HEADING,
	HINWEIS,
	INFO,
	MOUNTED,
	SUCCESS,
	UPDATED,
	WARNING,
} from '../../assets/js/.config.js';

interface CustomersData {
    kunden: [];
    kunde: {};
    loading: boolean;
}

export const useCustomersStore = defineStore('customersStore', {
    state: (): CustomersData => ({
        kunden: [],
        kunde: {},
        loading: false,
    }),
    getters: {
        getCustomerById: (state: any) => state.companyID,
        getCustomerByName(state: any) {
            return this.customerData.name === state.name
                ? state
                : 'No customer available!';
        },
        totalCustomersCount(state: any) {
            return state.value.length;
        },
    },
    actions: {
        async fetchCustomers() {
            this.loading = true;
            const res = await fetch('http://localhost:3000/kunden/');
            this.kunden = await res.json();
            console.log(this.kunden);
            this.loading = false;
        },
        async addCustomer(data: {}) {
            //console.clear();

            console.info('%caddCustomer - STORE:', HEADING, 'Data: ', data);

            const res: any = await fetch('http://localhost:3000/kunden/', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {'Content-Type': 'application/json'},
            });

            if (res.error) {
                console.error('An --> ERROR occured! <--', res.error);
            }
        },
        async updateCustomer(id: string, data: {}) {
            //console.clear();
            const customer = this.kunden.find((t: any) => t.id === id);
            this.id = id;
            console.info(
                '%cupdateCustomer - STORE:',
                HEADING,
                customer,
                'Data: ',
                data,
            );

            const res: any = await fetch('http://localhost:3000/kunden/' + id, {
                method: 'PATCH',
                body: JSON.stringify(data),
                headers: {'Content-Type': 'application/json'},
            });

            if (res.error) {
                console.error('An --> ERROR occured! <--', res.error);
            }
        },
    },
});
