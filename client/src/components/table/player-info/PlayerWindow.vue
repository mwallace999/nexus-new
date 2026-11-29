<template>
    <div class="player-window">
        <button @click="onEndTurn" class="btn btn-brass"> END TURN </button>
    </div>
</template>

<script>
import { mapActions } from 'pinia';
import { useGameStore } from '../../../store';

export default {
    components: {
    },
    data() {
        return {
        };
    },
    methods: {
        ...mapActions(useGameStore, ['endTurn']),
        onEndTurn() {
            this.endTurn();
        }
    },
};
</script>

<style scoped>
.player-window {
    height: 100%;
    padding: 18px;
    box-sizing: border-box;
}
</style>
