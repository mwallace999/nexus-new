<template>
    <div class="player-window">
        <div>
            <button @click="onEndTurn" class="custom-button" style="background-color: blue;"> END TURN </button>
        </div>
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
    background-color: gray;
}
.custom-button {
    background-color: rgb(225, 14, 14);
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin: 5px;
}
</style>
