<template>
    <!-- Unterschriftsfelder -->
    <div @mouseout="storeData">
        <header
            class="text-2xl text-red-400 hover:text-green-400 cursor-pointer"
            @click="isVisible"
        >
            <h2>Unterschriften</h2>
            <h3>Auftragsbestätigung</h3>
        </header>
        <div
            class="flex cols-span-2 gap-2"
            data-role="signatures"
            v-show="props.visible"
        >
            <div class="cols-span">
                <h2
                    class="text-green-500 text-2xl hover:text-red-400 cursor-pointer my-3"
                    @click="clearCVSEmployee"
                >
                    Mitarbeiter
                </h2>
                <canvas
                    ref="cvsEmployee"
                    id="employee"
                    :width="width"
                    :height="height"
                    @mousedown="initDrawing"
                    @mousemove="drawing"
                    @mouseup="isDrawing = false"
                    @mouseout="isDrawing = false"
                >
                    CANVAS
                </canvas>
            </div>

            <div class="cols-span">
                <h2
                    class="text-green-500 text-2xl hover:text-red-400 cursor-pointer my-3"
                    @click="clearCVSCustomer"
                >
                    Kunde
                </h2>
                <canvas
                    ref="cvsCustomer"
                    id="customer"
                    :width="width"
                    :height="height"
                    @mousedown="initDrawing"
                    @mousemove="drawingCustomer"
                    @mouseup="isDrawing = false"
                    @mouseout="isDrawing = false"
                >
                    CANVAS
                </canvas>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {onMounted, onUpdated, reactive, ref} from 'vue';
import {useOrderStore} from '../../stores/modules/orderStore';
import {
    HEADING,
    INFO,
    MOUNTED,
    MAIN_VIEW,
    CHILD_VIEW,
} from '../../assets/js/.config.js';

const orderSignatureStore = useOrderStore();
const cvsEmployee: any = ref(null);
const cvsCustomer: any = ref(null);
let ctxEmployee: any = ref(null);
let ctxCustomer: any = ref(null);
const width: number = 300;
const height: number = 150;
let isDrawing = false;

const emit = defineEmits(['storeSignatureData']);

const props = {
    visible: false,
};

interface SignatureData {
    // Employee
    employeePNG: String;
    employeeJpeg: String;
    employeeLink: HTMLAnchorElement;
    // Customer
    customerJpeg: String;
    customerPNG: String;
    customerLink: HTMLAnchorElement;
}

const sig: SignatureData = reactive({
    // Employee
    employeePNG: '',
    employeeJpeg: '',
    employeeLink: document.createElement('a'),
    // Customer
    customerJpeg: '',
    customerPNG: '',
    customerLink: document.createElement('a'),
});

let lastX = 0;
let lastY = 0;

const initContext = () => {
    ctxEmployee = cvsEmployee.value.getContext('2d');
    ctxEmployee.fillStyle = 'orange';
    ctxEmployee.fillRect(1, 1, 298, 148);
    ctxCustomer = cvsCustomer.value.getContext('2d');
    ctxCustomer.fillStyle = 'white';
    ctxCustomer.fillRect(1, 1, 298, 148);
};
const initDrawing = (e: any) => {
    console.log('... is drawing', lastX, lastY, e.offsetX, e.offsetY);
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
};

const drawing = (e: any) => {
    if (!isDrawing) return;

    ctxEmployee.strokeStyle = '#ff0000';
    ctxEmployee.lineWidth = 1;
    ctxEmployee.lineCap = 'round';

    ctxEmployee.fillStyle = 'white';
    ctxEmployee.beginPath();
    ctxEmployee.moveTo(lastX, lastY);
    ctxEmployee.lineTo(e.offsetX, e.offsetY);
    [lastX, lastY] = [e.offsetX, e.offsetY];
    ctxEmployee.stroke();
    ctxEmployee.fillRect(
        0,
        0,
        cvsEmployee.widthEmployee,
        cvsEmployee.heightEmployee,
    );
};

const drawingCustomer = (e: any) => {
    if (!isDrawing) return;

    ctxCustomer.strokeStyle = '#ff0000';
    ctxCustomer.lineWidth = 1;
    ctxCustomer.lineCap = 'round';

    ctxCustomer.fillStyle = 'white';
    ctxCustomer.beginPath();
    ctxCustomer.moveTo(lastX, lastY);
    ctxCustomer.lineTo(e.offsetX, e.offsetY);
    [lastX, lastY] = [e.offsetX, e.offsetY];
    ctxCustomer.stroke();
    ctxCustomer.fillRect(
        0,
        0,
        cvsCustomer.widthEmployee,
        cvsCustomer.heightEmployee,
    );
};

const clearCVSEmployee = (e: any) => {
    /*console.clear();
    console.log('cleared canvas ...', width, height);
    console.log(ctxEmployee);*/

    ctxEmployee.clearRect(0, 0, 300, 150);
};

const clearCVSCustomer = (e: any) => {
    /*
    console.clear();
    console.log('cleared canvas ...', width, height);
    console.log(ctxCustomer);*/

    ctxCustomer.clearRect(0, 0, 300, 150);
};

const isVisible = (e: any) => {
    //console.clear()
    const container = e.currentTarget.nextSibling;
    container.style.backgroundColor = 'silver';
    container.style.padding = '11px';
    const empl: any = document.getElementById('employee');
    const cust: any = document.getElementById('customer');

    props.visible = !props.visible;

    if (!props.visible) container.style.display = 'none';
    else {
        container.style.display = 'flex';
        container.style.cursor = 'pointer';
    }
    //console.log(`%ccontainer isVisble: ${props.visible} `, 'color:red;');
};
/** storeData - Unterschriften in Base64 speichern
 *
 * @param e
 */
const storeData = (e: any) => {
    //console.clear();
    // Canvas to data url in jpeg & png format
    orderSignatureStore.order.signature.employeeJpeg = sig.employeeJpeg =
        cvsEmployee.value.toDataURL('image/jpeg', 0.8);
    orderSignatureStore.order.signature.customerJpeg = sig.customerJpeg =
        cvsCustomer.value.toDataURL('image/jpeg', 0.8);
    orderSignatureStore.order.signature.employeePNG = sig.employeePNG =
        cvsEmployee.value.toDataURL('image/png', 0.8);
    orderSignatureStore.order.signature.customerPNG = sig.customerPNG =
        cvsCustomer.value.toDataURL('image/png', 0.8);
    // Links for download
    /*
    orderSignatureStore.order.signature.customerLink = sig.customerLink =
        createLink('customer-signature', sig.customerPNG);
    orderSignatureStore.order.signature.employeeLink = sig.employeeLink =
        createLink('employee-signature', sig.employeePNG);
    */
    //console.info(sig, orderSignatureStore.order.signature);
    getSignatureData(sig);
};
/** Unterschrift in neuem Fenster ausgben.
 *
 * @param DataURL : Base64(Canvas toDataURL())
 */
const openInNewWindow = (DataURL: any) => {
    // open in new window
    const win: any = window.open();
    /**/
    win.document.write(`<img src="${DataURL}" alt="Signature of Employee"/>`);
};
const createLink = (name: String, href: any) => {
    const link = document.createElement('a');
    link.download = name + '.png';
    link.href = href;
    link.click();
    return link;
};

const getSignatureData = (sig: any) => {
    //console.clear();
    emit('storeSignatureData', sig);
    //console.info('%cgetSignatureData(OrderSignatureData):', CHILD_VIEW);
};

// Lifecycle Hooks
onMounted(() => {
    //console.info('OrderSignature mounted ...');
    initContext();
});

onUpdated(() => {
    /*
    console.log(
        'updated: ... is drawing',
        cvsEmployee.value.offsetX,
        cvsEmployee.value.offsetY,
    );
    */
});
</script>

<style scoped>
canvas {
    border: 1px solid darkblue;
}
</style>
