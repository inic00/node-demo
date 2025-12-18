<template>
  <div class="about">
   <VirtualList></VirtualList>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
<script lang="ts" setup>
import VirtualList from '../../components/VirtualList.vue'

</script>