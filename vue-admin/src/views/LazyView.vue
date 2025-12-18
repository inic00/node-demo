<template>
    <div>
    <Masonry :options="masonryOptions">
      <img src="https://picsum.photos/id/237/200/300" alt="">
      <img src="https://picsum.photos/id/238/200/300" alt="">
      <img src="https://picsum.photos/id/239/200/300" alt="">
      <img src="https://picsum.photos/id/232/200/300" alt="">
      <img src="https://picsum.photos/id/233/200/300" alt="">
      <img src="https://picsum.photos/id/234/200/300" alt="">
   
    </Masonry>
    </div>
</template>

<script set>
import Masonry from 'vue-masonry-css';
</script>

<style scoped>
.waterfall {
  display: flex;
  flex-wrap: wrap;
}
.waterfall-item {
  margin: 10px;
}
.waterfall-item img {
  width: 100%;
  display: block;
}
</style>