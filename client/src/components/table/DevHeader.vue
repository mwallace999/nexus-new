<template>
    <!-- Placeholder header for dev-only controls -->
    <div class="dev-header">
        <button @click="newGame" class="custom-button"> NEW GAME </button>
        <label>
            THIS PLAYER:
            <select v-model.number="thisPlayer">
                <option value="1">Player 1</option>
                <option value="2">Player 2</option>
            </select>
        </label>
        <div>
            CURRENT PLAYER: {{ currentPlayer }}
        </div>
    </div>
</template>

<script>
import { mapActions, mapState, mapWritableState } from 'pinia';
import { useGameStore } from '../../store';

export default {
    computed: {
        ...mapState(useGameStore, ['currentPlayer']),
        ...mapWritableState(useGameStore, ['thisPlayer']),
    },
    methods: {
        ...mapActions(useGameStore, ['syncNewGame']),
        newGame() {
            this.syncNewGame(true);
        }
    },
};
</script>

<style scoped>
.dev-header {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
}
.custom-button {
    background-color: rgb(225, 14, 14);
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}
</style>
