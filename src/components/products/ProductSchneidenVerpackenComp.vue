<template>
    <div class="grid grid-cols-1">
        <h2 class="text-2xl text-red-900">Nur schneiden und verpacken</h2>
        <p>Alle zuvor getroffenen Einstellungen werden somit gelöscht!</p>
        <button
            @click.prevent="confirm"
            class="my-4 mx-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full transition-transform transform-gpu hover:-translate-y-1 hover:shadow-lg"
        >
            Bestätigt!
        </button>
    </div>
</template>

<script setup lang="ts">
import {HEADING, INFO, MOUNTED, CHILD_VIEW} from '../../assets/js/.config.js';
import {reactive, onMounted, onUpdated, onUnmounted} from 'vue';

const emit = defineEmits(['updateSchneidenVerpackenData']);
const data = reactive({
    schneidenVerpacken: false,
});
const confirm = () => {
    console.clear();
    console.info('%cNur Schneiden & Verpacken - confirm()', CHILD_VIEW);
    data.schneidenVerpacken = true;
    emit('updateSchneidenVerpackenData', data);
    console.info('Sie haben alle Einträge verloren!');
};

onMounted(() => {
    //console.info('%cProductSchneidenVerpackenComp ... onMounted: ', MOUNTED);
    data.schneidenVerpacken = false;
    emit('updateSchneidenVerpackenData', data);
});

onUnmounted(() => {
    //console.info('%cProductSchneidenVerpackenComp ... onUnmounted: ', MOUNTED);
});

onUpdated(() => {
    //console.info('%cProductSchneidenVerpackenComp ... onMounted: ', INFO);
});
</script>
