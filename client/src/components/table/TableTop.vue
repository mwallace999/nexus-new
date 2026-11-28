<template>
    <!-- TABLE -->
    <div :class="{ 'table-top': true, 'disable-mouse': !isCurrentPlayer }">
        <div class="header border"><dev-header></dev-header></div>

        <div class="border"><player-info-layout></player-info-layout></div>
        <div class="center border felt"><board-layout></board-layout></div>
        <div class="border gray"><token-info-layout></token-info-layout></div>

        <div class="border gray"></div>
        <div class="border gray"></div>
        <div class="border gray"></div>
    </div>
    <!-- DIALOGS -->
    <dice-layout v-if="activeModal === 'diceRoller'"></dice-layout>
</template>

<script>
import BoardLayout from './board/BoardLayout.vue'; 
import TokenInfoLayout from './token-info/TokenInfoLayout.vue';
import DiceLayout  from '../dice/DiceLayout.vue';
import PlayerInfoLayout from './player-info/PlayerInfoLayout.vue'
import DevHeader from './DevHeader.vue';
import { mapState } from 'pinia';
import { useGameStore } from '../../store';

export default {
    components: {
        BoardLayout,
        TokenInfoLayout,
        DiceLayout,
        PlayerInfoLayout,
        DevHeader
    },
    data() {
        return {
        };
    },
    computed: {
        ...mapState(useGameStore, ['activeHex', 'enemyHex', 'fetchDiceByHexId', 'activeModal', 'isCurrentPlayer']),
    },
    methods: {
    },
};
</script>

<style scoped>
.table-top {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    grid-template-rows: 10vh 2fr 1fr;
    gap: 10px;
    height: calc(100vh - 20px);
    margin: 10px;
}
.header {
    grid-column: 1 / 4;
    /* Dev controls stay usable even when it's not this player's turn */
    pointer-events: auto;
}
.center {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
}
.border {
    border:  solid black 2px;
    border-radius: 5px;
}
.gray {
    background-color: gray;
}
.felt {
    /* Dark billiard-table green, slightly lighter in the middle like lit felt */
    background: radial-gradient(ellipse at center, #1b8a52 0%, #126b40 70%, #0e5a35 100%);
}
.disable-mouse {
    pointer-events: none;
}
</style>