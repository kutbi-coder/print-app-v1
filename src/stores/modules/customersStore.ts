/**
 * Customers Data Store
 */
import { stat } from 'fs';
import { defineStore } from 'pinia';
import { Url } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';

interface CustomersData {
    kunden: [];
    loading: boolean;
}

export const useCustomersStore = defineStore('customersStore', {
    state: (): CustomersData => {
        return {
            kunden: [],
            loading: false,
        };
    },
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
        async getCustomers() {
            this.loading = true;
            const res = await fetch('http://localhost:3000/kunden');
            const data = await res.json();

            this.kunden = data;
            this.loading = false;
        },
        setCustomerData(CustomersData: any) {
            this.$state = CustomersData;
        },
    },
});
