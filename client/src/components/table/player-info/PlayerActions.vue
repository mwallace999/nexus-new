<template>
    <div class="player-actions-grid">
        <button v-for="action in actions" :key="action.id"
            :class="{
                'player-action-button':  true,
                'active': action.id === currentAction
            }"
            @click="handleActionClick(action.id)"
        >
            {{ action.label }}
        </button>
    </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useGameStore } from '../../../store';

export default {
    components: {
    },
    data() {
        return {
            actions: [
                { id: 'SUMMON', label: 'SUMMON' },
                { id: 'PLAYER_TBD', label: '???' }
            ]
        };
    },
    computed: {
        ...mapState(useGameStore, ['currentAction', 'activeHex'])
    },
    methods: {
        ...mapActions(useGameStore, ['handleActionClick']),
    },
};
</script>

<style scoped>
.player-actions-grid {
    background-color: gray;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    gap: 8px;
    padding: 8px;
    overflow: hidden;
}
.player-action-button {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 2px solid #111;
    border-radius: 8px;
    background: linear-gradient(#444, #262626);
    color: #f1e7c9;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 800;
    letter-spacing: 2px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 3px 0 #000;
    cursor: pointer;
    transition: background 0.15s, transform 0.08s, box-shadow 0.08s;
}
.player-action-button:hover {
    background: linear-gradient(#555, #303030);
}
.player-action-button:active {
    transform: translateY(2px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 1px 0 #000;
}
/* Selected action */
.player-action-button.active {
    background: linear-gradient(#f0cf6a, #b88d24);
    color: #1a1a1a;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 3px 0 #000, 0 0 10px rgba(240, 207, 106, 0.6);
}
</style>