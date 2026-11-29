<template>
    <div :class="['hexagon', 'outer-border', { revealed: !hexData.hexStatusArray.includes('hidden') }]" @click="console.log('HEX CLICKED', hexData); handleHexClick(hexData.id)">
        <!-- Player-colored ring only on claimed hexes; otherwise the tile fills the gold band -->
        <div :class="['hexagon', 'inner-border', ...hexData.hexStatusArray]" :style="{ backgroundColor: hexData.hexBorderColor || 'transparent' }">
        <div :class="['hexagon', 'inner-hex', { unclaimed: !hexData.hexBorderColor, 'claimed-black': hexData.hexBorderColor === 'black' }, ...hexData.hexStatusArray]" :style="innerHexStyle">
            <token-layout
                v-if="hexData.tokenPlayer"
                :token-data="hexData"
                :is-animated="true"
            />
        </div>
        </div>
    </div>
</template>

<script>
import TokenLayout from './TokenLayout.vue'
import { mapActions } from 'pinia';
import { useGameStore } from '../../../store';
import landImages from '../../../lib/landImages';


export default {
    components: {
        TokenLayout
    },
    props: {
        hexData: Object,
    },
    data() {
        return {};
    },
    computed: {
        // Land artwork for the hex's color, with the plain color as a fallback
        innerHexStyle() {
            const image = landImages[this.hexData.hexColor];
            const id = this.hexData.id || 0;
            return {
                backgroundColor: this.hexData.hexColor,
                backgroundImage: image ? `url(${image})` : 'none',
                // Offsets the wood grain on unrevealed hexes so neighbours don't look identical
                '--grain-pos': `${(id * 37) % 100}% ${(id * 61) % 100}%`
            };
        }
    },
    methods: {
        ...mapActions(useGameStore, ['handleHexClick'])
    },
};
</script>

<style scoped>
.hexagon {
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
}
/* Thin brass band around every hex, like the pinline on the panels */
.outer-border {
    width: 100px;
    height: 110px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #d9bf80 0%, #9e8048 40%, #c9ad70 60%, #7d6232 100%);
}
/* Revealed hexes drop the gold band so the land artwork stands on its own */
.outer-border.revealed {
    background: transparent;
}
.inner-border {
    width: 98px;
    height: 108px;
    display: flex;
    justify-content: center;
    align-items: center;
  
}
.inner-hex {
    width: 86px;
    height: 96px;
    transition: width 0.15s, height 0.15s;
    display: flex;
    justify-content: center;
    align-items: center;
    background-size: cover;
    background-position: center;
}
/* Unrevealed hexes: oak tiles matching the tabletop (shorthand also hides the land artwork) */
.inner-hex.hidden {
    background: url('../../../assets/table/Oak.jpg') var(--grain-pos, center) / 300px !important;
}
/* Black ring is drawn heavier (8px vs 6px) so it reads the same weight as white on a dark board */
.inner-hex.claimed-black {
    width: 82px;
    height: 92px;
}
/* Unclaimed hexes have no ring: the tile reaches right to the gold band */
.inner-hex.unclaimed {
    width: 98px;
    height: 108px;
}
</style>