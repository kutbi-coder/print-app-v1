import { defineStore } from 'pinia';

import { SUCCESS, WARNING } from '../../assets/js/.config.js';

/**/
interface OrderData {
    order_id: '';
    status: '';
    createdAt: Date;
    customer: {
        contactId: '';
        contactName: '';
        companyId: '';
        companyName: '';
    };
    produkt: {
        produktAuswahl: {
            produktArt: '';
            seiten: 0;
            format: '';
            material: '';
            grammatur: '';
            pdf: null;
        };
        produktVerarbeitung: {
            weiterverarbeitung: {
                falzen: '';
                heften: '';
                sonstiges: [];
                nummerierung: '';
                hardcover: '';
                schrauben: '';
                metallecken: '';
                eckenAbrunden: '';
            };
            veredelung: {
                laminierung: [];
                praegung_lackierung: [];
                stanzen: [];
                doppeltbogen: [];
            };
            schneidenVerpacken: false;
        };
        produktVorstufe: {
            layout: '';
            layouttermin: '';
            liefertermin: '';
            musteransicht: [];
            druck: '';
            preisstaffelung: [];
            stueckzahl: 0;
            produktpreis: 0;
        };
        skizze: {
            imageData: {};
            blob: Blob;
            png: null;
            jpeg: null;
            link: HTMLAnchorElement;
            toDataUrl: '';
        };
    };
    signature: {
        employeeJpeg: '';
        employeeLink: null;
        employeePNG: '';
        customerJpeg: '';
        customerLink: null;
        customerPNG: '';
    };
    orders: [];
}

const storeOrders = (arr: any, item: any) => {
    arr.push(item);
};

//const orders = [];

export const useOrderStore = defineStore('orders', {
    state: () => ({
        /* */
        order: {
            order_id: '',
            status: '',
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
                employeeLink: null,
                employeePNG: '',
                customerJpeg: '',
                customerLink: null,
                customerPNG: '',
            },
        },
        orders: <any>[],
        cleanData: {},
        cleanUp: false,
    }),
    getters: {},
    actions: {
        addOrder(item: any) {
            //console.clear();
            this.order = {...item};
            this.orders.push(this.order);

            console.log('%cORDER - OrderStore(addOrder)', WARNING, this.order);
            console.info('%cORDERS - OrderStore(add): ', SUCCESS, this.orders);
        },
        cleanEntries(d: any) {
            this.order.produkt.produktAuswahl = d; // Update state: Cleaning all entries from order
        },
    },
});
