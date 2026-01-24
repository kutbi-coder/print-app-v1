/**
 * Customers Data Store
 */
import { defineStore } from 'pinia';
import { Url } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';

interface CustomersData {
    customerData: {
        customerID: string;
        name: string;
        surname: string;
        phone: string;
        email: string;
        role: string;
        createdAt: Date;
        department: string;
    };
    contactData: {
        contactID: string;
        name: string;
        surname: string;
        phone: string;
        email: string;
        whatsUpNumber: string;
    };
    companyData: {
        companyID: string;
        companyName: string;
        phone: string;
        email: string;
        address: {
            country: string;
            zipCode: number;
            city: string;
            street: string;
            number: string;
            webpage: Url | string;
        };
    };
}

export const CustomersStore = defineStore('customers', {
    state: (): CustomersData => {
        return {
            customerData: {
                customerID: '',
                name: '',
                surname: '',
                phone: '',
                email: '',
                role: '',
                createdAt: new Date(),
                department: '',
            },
            contactData: {
                contactID: '',
                name: '',
                surname: '',
                phone: '',
                email: '',
                whatsUpNumber: '',
            },
            companyData: {
                companyID: '',
                companyName: '',
                phone: '',
                email: '',
                address: {
                    country: '',
                    zipCode: 0,
                    city: 'Berlin',
                    street: '',
                    number: '',
                    webpage: '',
                },
            },
        };
    },
    getters: {
        getCustomerID: (state: any) => state.companyID,
    },
    actions: {
        setCustomerData(CustomersData: any) {
            this.$state = CustomersData;
        },
    },
});
