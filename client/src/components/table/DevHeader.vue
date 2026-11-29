<template>
    <!-- Placeholder header for dev-only controls -->
    <div class="dev-header">
        <button @click="newGame" class="btn btn-oxblood"> NEW GAME </button>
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
    gap: 28px;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 2px;
}
select {
    margin-left: 6px;
    padding: 4px 8px;
    border: 1px solid var(--brass);
    border-radius: 6px;
    background: #1e1c1a;
    color: var(--cream);
    font-family: inherit;
    font-weight: 700;
    cursor: pointer;
}
</style>
