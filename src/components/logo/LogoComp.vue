<template>
    <!-- Duruprint Logo -->
    <div data-role="logo-container" class="flex text-red-100">
        <div
            class="hover:cursor-pointer"
            data-role="logo"
            @click="$router.push('/neu')"
        >
            <img class="" src="../../assets/images/company_logos/dp_logo.png" />
        </div>
        <!-- Duruprint Data -->
        <div class="">
            <h2 class="text-red-500 text-base">Auftragsmanager</h2>
            <ul class="text-red-300">
                <li>Turmstraße 70</li>
                <li>10551 Berlin</li>
                <li>Tel: 030 86 32 86 180</li>
                <li>Fax: 030 391 27 97</li>
                <li>
                    <a href="info@duruprint.de" target="_blank"
                        >info@duruprint.de</a
                    >
                </li>
                <li>
                    <a href="www.duruprint.de" target="_blank"
                        >www.duruprint.de</a
                    >
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
[data-role='logo-container'] {
    text-align: left;
    font-size: 11pt;
    color: crimson;
}

[data-role='logo'] {
    height: auto;
    margin: 0 11px 0 0;
    width: 40px;
}
</style>
