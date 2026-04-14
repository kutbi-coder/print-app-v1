import { defineStore } from 'pinia';
import { useRouter } from 'vue-router';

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

export const useOrderStore = defineStore('orders', {
    state: () => ({
        /* */
        order: <any>{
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
    }),
    getters: {},
    actions: {
        addOrder(item: any) {
            const router = useRouter();
            //console.clear();
            this.order = {...item};
            this.orders.push(this.order);
            console.log('NEVER - OrderStore(addOrder)', this.order);
            console.info('OrderStore(add): ', this.orders);
            router.push('/neu');
        },
    },
});
