<template>
    <!-- TABLE -->
    <div :class="{ 'table-top': true, 'disable-mouse': !isCurrentPlayer }">
        <div class="header tray stone"><dev-header></dev-header></div>

        <div class="tray felt"><player-info-layout></player-info-layout></div>
        <div class="center tray felt felt-board"><board-layout></board-layout></div>
        <div class="tray felt"><token-info-layout></token-info-layout></div>

        <div class="tray felt"></div>
        <div class="tray felt"></div>
        <div class="tray felt"></div>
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
    gap: 14px;
    height: calc(100vh - 28px);
    margin: 14px;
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
/*
 * Each panel is a tray recessed into the oak table:
 * dark rim, thin brass pinline, and a soft shadow falling in from the top edge.
 */
.tray {
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    box-shadow:
        0 0 0 1px rgba(0, 0, 0, 0.85),          /* crisp outer edge */
        0 1px 0 1px rgba(255, 220, 160, 0.12),  /* light catching the table lip */
        inset 0 0 0 3px var(--wood-rim),        /* dark wooden rim */
        inset 0 0 0 4px rgba(201, 164, 92, 0.55), /* brass pinline */
        inset 0 10px 18px -6px rgba(0, 0, 0, 0.7), /* depth from the top edge */
        inset 0 0 30px rgba(0, 0, 0, 0.35);     /* gentle vignette */
}
/* Side and bottom panels: felt, a touch darker so the board stands out */
.felt {
    background:
        linear-gradient(rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.28)),
        url('../../assets/table/Felt.jpg') center / cover;
}
/* The board: brighter felt under an overhead lamp */
.felt-board {
    background:
        radial-gradient(ellipse at center, rgba(255, 255, 230, 0.10) 0%, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.35) 100%),
        url('../../assets/table/Felt.jpg') center / cover;
}
/* Header: plain charcoal gray */
.stone {
    background: #3d3b39;
    color: var(--cream);
}
.disable-mouse {
    pointer-events: none;
}
</style>