<template>
    <!-- Unterschriftsfelder -->
    <div>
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
            @dblclick="storeData"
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
import {useStore} from '../../stores/Store';

const store = useStore();
const cvsEmployee: any = ref(null);
const cvsCustomer: any = ref(null);
let ctxEmployee: any = ref(null);
let ctxCustomer: any = ref(null);
const width: number = 300;
const height: number = 150;
let isDrawing = false;

const props = {
    visible: false,
};

const sig = reactive({
    customerJpeg: '',
    employeeJpeg: '',
    customerDataURL: '',
    employeeDataURL: '',
});

let lastX = 0;
let lastY = 0;

const initContext = () => {
    ctxEmployee = cvsEmployee.value.getContext('2d');
    ctxCustomer = cvsCustomer.value.getContext('2d');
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
    console.clear();
    console.log('cleared canvas ...', width, height);
    console.log(ctxEmployee);

    ctxEmployee.clearRect(0, 0, 300, 150);
};

const clearCVSCustomer = (e: any) => {
    console.clear();
    console.log('cleared canvas ...', width, height);
    console.log(ctxCustomer);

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
    console.log(`%ccontainer isVisble: ${props.visible} `, 'color:red;');
};
/** storeData - Unterschriften in Base64 speichern
 *
 * @param e
 */
const storeData = (e: any) => {
    //console.clear()
    const customerEmployee = ctxEmployee.getImageData(0, 0, width, height);
    const customerSignature = ctxCustomer.getImageData(0, 0, width, height);
    const employeeDataURL = cvsEmployee.value.toDataURL();
    const customerDataURL = cvsCustomer.value.toDataURL();

    const employeeJpegURL = cvsEmployee.value.toDataURL({
        mimeType: 'image/jpeg',
        quality: 0.8,
    });
    const customerJpegURL = cvsCustomer.value.toDataURL({
        mimeType: 'image/jpeg',
        quality: 0.8,
    });
    sig.employeeDataURL = employeeDataURL;
    sig.customerDataURL = customerDataURL;
    sig.employeeJpeg = employeeJpegURL;
    sig.customerJpeg = employeeJpegURL;

    console.info(sig);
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

onMounted(() => {
    console.info('OrderSignature mounted ...');
    initContext();
});

onUpdated(() => {
    console.log(
        'updated: ... is drawing',
        cvsEmployee.value.offsetX,
        cvsEmployee.value.offsetY,
    );
});
</script>

<style scoped>
canvas {
    border: 1px solid darkblue;
}
</style>
