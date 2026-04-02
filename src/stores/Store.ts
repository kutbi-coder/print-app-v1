import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import { CVSStore } from './modules/canvasStore';
import { useEmployeesStore } from './modules/employeesStore';
import { useOrderStore } from './modules/orderStore';

export const useStore = defineStore('store', () => {
    const count = ref(0);
    const items = ref([]);

    //const Employees = handleEmployees();
    const Order = useOrderStore();
    const CVSData = CVSStore();

    function confirmOrder(orderId: string, confirmationData: any) {
        const order: any = items.value.find((o: any) => o.id === orderId);
        console.log(order);
        if (order) {
            order.confirmation = confirmationData;
            order.status = 'In Production'; // Status automatisch weiterschalten

            // Tipp: Hier könnte das Base64-Bild(Unterschrift) an das Backend gesendet werden
            order.skizzeJpeg = ''; //setJpeg('')
            console.log(
                '%cGespeicherte Unterschrift für Auftrag ' + orderId,
                confirmationData.image,
            );
        }
    }

    // Creating Order
    const createOrder = (obj: any) => {
        obj.id = '_' + obj.customer + '_' + ++obj.id;
        obj.status = 'Auftragsannahme: ';
        obj.createdAt = Date.now();

        obj.employeeJpeg = null;
        obj.customerJpeg = null;
        obj.skizzeJpeg = null; //CVSData;
        console.log('createOrder', obj);
    };

    function fetchOrders() {
        alert('Funktioniert!');
    }

    return {
        count,
        confirmOrder,
        createOrder,
        fetchOrders,
    };
});
