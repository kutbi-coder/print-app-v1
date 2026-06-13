<!-- Template-Part -->
<template>
    <div class="cols-span-2">
        <h2
            class="text-green-500 text-2xl"
            @click="isVisible"
            @mouseover="over"
            v-on:mouseout="out"
        >
            Skizze
        </h2>
        <canvas
            ref="cvs"
            id="skizze"
            :width="width"
            :height="height"
            @mousedown="initDrawing"
            @mousemove="drawing"
            @mouseup="isDrawing = false"
            @mouseout="isDrawing = false"
            @dblclick="clearCVS"
            v-show="props.visible"
        >
            CANVAS
        </canvas>
        <!-- Storing Canvas as ... -->
        <div>
            <button
                @click.prevent="saveCanvas"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full m-2"
            >
                Save Canvas as ... toDataUrl
            </button>
            <button
                @click.prevent="storeJpeg"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full m-2"
            >
                Store as Jpeg
            </button>
        </div>
    </div>
</template>
<!-- Script-Part -->
<script setup lang="ts">
import {
    HEADING,
    INFO,
    MOUNTED,
    UPDATED,
    ERROR,
    WARNING,
} from '../../assets/js/.config.js';
import {ref, onMounted, onUpdated, useTemplateRef} from 'vue';
import {useOrderStore} from '../../stores/modules/orderStore.js';

interface SkizzeData {
    imageData: {};
    toDataUrl: string;
    link: HTMLAnchorElement;
    blob: Blob;
    jpeg: '';
    png: '';
}

const orderSkizze = useOrderStore();

// Skizze-Data
const skizzeData: SkizzeData = {
    imageData: {},
    toDataUrl: '',
    link: document.createElement('a'),
    blob: new Blob(),
    jpeg: '',
    png: '',
};

//const MainStore: any = ()
const cvs: any = ref(null);
let ctx: any = ref(null);
const width: number = 600;
const height: number = 500;
let isDrawing = false;
const props = {
    visible: false,
};

let lastX = 0;
let lastY = 0;

/** initContext
 *  Canvas 2d Context initialisiert: ctx
 */
const initContext = () => {
    ctx = cvs.value.getContext('2d');
    ctx.fillStyle = 'lightgreen';
    ctx.fillRect(5, 5, 590, 490);
    return 0;
};

/** initDrawing
 * Wird bei mousedown aktiviert ->
 * isDrawing wird auf true gesetzt und die Mouseposition
 * aktualisiert.
 * @param e: EventHandler(Canvas Element)
 */
const initDrawing = (e: any) => {
    //console.log('... is drawing', e.offsetX, e.offsetY);
    isDrawing = true;

    [lastX, lastY] = [e.offsetX, e.offsetY];
};
/** drawing
 * Wird bei mousemove getriggert, nur wenn isDrawing = true ist.
 * Das ctx wird zum Zeichnen aktiviert.
 * - Linienstärke: 2
 * - Linienabschluss: rund usw.
 * - fillRect: Die gesamte Canvasfläche wird gezeichnet.
 * @param e: EventHadler(Canvas Element)
 */
const drawing = (e: any) => {
    if (!isDrawing) return;
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    [lastX, lastY] = [e.offsetX, e.offsetY];
    ctx.stroke();
    ctx.fillRect(0, 0, cvs.width, cvs.height);
};

/** clearCVS
 * Bereinigung des Canvas(Löschen)
 * @param e: EventHandler(Canvas Element)
 */
const clearCVS = (e: any) => {
    /*
    console.clear();
    console.log('cleared canvas ...', width, height);
    let cx = cvs.value.getContext('2d')
    console.log(ctx);*/

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'lightgreen';
    ctx.fillRect(5, 5, width - 10, height - 10);
};

/** over/out - Styling bei hover
 *
 * @param e: EventHandler (h2 Element)
 */
const over = (e: any) => {
    const elem = e.currentTarget;
    elem.style.cursor = 'pointer';
    elem.style.color = 'crimson';
    elem.style.fontSize = '22pt';
};
const out = (e: any) => {
    const elem = e.currentTarget;
    elem.style.cursor = 'pointer';
    elem.style.color = 'green';
    elem.style.fontSize = '20pt';
};
/** isVisible - Blendet Canvas ein-/ausgeblendet
 * Beim Klick auf das H2-Element wird das Canvas
 * ein-/ausgeblendet und einige Stylings vorgenommen.
 * @param e: EventHandler(Canvas Element)
 */
const isVisible = (e: any) => {
    //console.info(e.currentTarget.nextSibling, props)
    const cvs = e.currentTarget.nextSibling;
    props.visible = !props.visible;
    if (!props.visible) cvs.style.display = 'none';
    else {
        cvs.style.display = 'block';
        cvs.style.cursor = 'pointer';
    }
};

const storeJpeg = () => {
    //console.clear();
    //console.info('%cstoreJpeg:', INFO);
    const skizze = ctx.getImageData(0, 0, width, height);
    const JpegURL = cvs.value.toDataURL('image/jpeg', 0.8);

    skizzeData.jpeg = JpegURL;
    //orderSkizze.order.produkt.skizze.jpeg =
    orderSkizze.order.produkt.skizze.jpeg = JpegURL;
    orderSkizze.order.produkt.skizze.imageData = skizze.data;
    //console.log('storeJpeg', skizzeData, orderSkizze.order);
};
/**
 * skizze: any
 */
const saveCanvas = () => {
    //console.clear();
    //console.info('%csaveCanvas:', INFO);
    const link = document.createElement('a') as HTMLAnchorElement;
    link.download = 'canvas-image.png';
    skizzeData.toDataUrl = cvs.value.toDataURL('image/png', 0.8);
    link.href = cvs.value.toDataURL('image/png', 0.8);
    link.click();
    skizzeData.link = link;
    storeJpeg();
    orderSkizze.order.produkt.skizze.toDataUrl = skizzeData.toDataUrl;
    //orderSkizze.order.produkt.skizze.link = link;
    console.log('saveCanvas - orderSkizze:', orderSkizze.order.produkt.skizze);
};

/** Lifehook onMounted
 * Initialisieren des Canvas-2d-Contexts.
 */
onMounted(() => {
    /*
    console.info(
        '%cProductSkizze ... mounted -> skizzeData:',
        MOUNTED,
        skizzeData,
    );*/
    initContext();

    //console.log();
});
/** Lifehook onUpdated
 * Nur eine Kontrollausgabe der Mausposition.
 */
onUpdated(() => {
    /*
    console.clear();
    console.log(
        '%cProductSkizze ... updated: ... is drawing',
        UPDATED,
        cvs.value.offsetX,
        cvs.value.offsetY,
        skizzeData,
    );
    */
    storeJpeg;
});
</script>
<!-- Scoped-Style-Part -->
<style scoped>
canvas {
    border: 1px solid darkblue;
}
</style>
