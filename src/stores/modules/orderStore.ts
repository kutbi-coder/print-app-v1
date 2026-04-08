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
        order: {
            order_id: '',
            createdAt: new Date(),
            customer: {
                contactId: '',
                contactName: '',
                companyId: '',
                companyName: '',
            },
            produkt: {
                produktAuswahl: {
                    produktArt: '',
                    seiten: 0,
                    format: '',
                    material: '',
                    grammatur: '',
                    pdf: null,
                },
                produktVerarbeitung: {
                    weiterverarbeitung: {
                        falzen: '',
                        heften: '',
                        sonstiges: [],
                        nummerierung: '',
                        hardcover: '',
                        schrauben: '',
                        metallecken: '',
                        eckenAbrunden: '',
                    },
                    veredelung: {
                        laminierung: [],
                        praegung_lackierung: [],
                        stanzen: [],
                        doppeltbogen: [],
                    },
                    schneidenVerpacken: false,
                },
                produktVorstufe: {
                    layout: '',
                    layouttermin: '',
                    liefertermin: '',
                    musteransicht: [],
                    druck: '',
                    preisstaffelung: [],
                    stueckzahl: 0,
                    produktpreis: 0,
                },
                skizze: {
                    imageData: {},
                    blob: Blob,
                    png: null,
                    jpeg: null,
                    link: HTMLAnchorElement,
                    toDataUrl: '',
                },
            },
            signature: {
                employeeJpeg: '',
                employeeLink: document.createElement('a'),
                employeePNG: '',
                customerJpeg: '',
                customerLink: document.createElement('a'),
                customerPNG: '',
            },
        },
        orders: [],
    }),
    getters: {},
    actions: {
        addOrder(item: never) {
            //console.clear();
            // An expected type using type assertions
            if (typeof item === 'object') {
                this.orders.push(item);
            } else if (typeof item === 'string') {
                alert('NEVER');
            }
            console.info('Order(data, id): ', this.orders);
            return 0;
        },
    },
});
