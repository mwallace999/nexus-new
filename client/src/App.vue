<template>
    <table-top/>
</template>

<script>
import TableTop from './components/table/TableTop.vue'
import { useGameStore } from './store'

export default {
    name: 'App',
    components: {
        TableTop
    },
    created() {
        useGameStore().listenToServerEvents();
    }
}
</script>

<style>
body {
    margin: 0;
    height: 100vh;
    overflow: hidden;
    /* Oak woodgrain tabletop */
    background: #3b1f12 url('./assets/table/Oak.jpg') center / cover;
}
#app {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    text-align: center;
    height: inherit;
    cursor: pointer;
}
.v-dialog {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  cursor: pointer;
}
</style>

