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
    </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onUpdated} from 'vue';
import {useStore} from '../../stores/Store';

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
};
/** initDrawing
 * Wird bei mousedown aktiviert ->
 * isDrawing wird auf true gesetzt und die Mouseposition
 * aktualisiert.
 * @param e: EventHandler(Canvas Element)
 */
const initDrawing = (e: any) => {
    console.log('... is drawing', e.offsetX, e.offsetY);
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
    console.clear();
    console.log('cleared canvas ...', width, height);
    //let cx = cvs.value.getContext('2d')
    console.log(ctx);

    ctx.clearRect(0, 0, width, height);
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
    const skizze = ctx.getImageData(0, 0, width, height);
    const JpegURL = cvs.value.toDataURL({
        mimeType: 'image/jpeg',
        quality: 0.8,
    });

    console.log(JpegURL, skizze, useStore);
};

/** Lifehook onMounted
 * Initialisieren des Canvas-2d-Contexts.
 */
onMounted(() => {
    console.info('SkizzeComp mounted ...');
    initContext();
});
/** Lifehook onUpdated
 * Nur eine Kontrollausgabe der Mausposition.
 */
onUpdated(() => {
    console.log(
        'updated: ... is drawing',
        cvs.value.offsetX,
        cvs.value.offsetY,
    );
    storeJpeg;
});
</script>

<style scoped>
canvas {
    border: 1px solid darkblue;
}
</style>
