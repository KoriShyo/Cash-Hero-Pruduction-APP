<template>
  <div class="col-md-12">
    <div class="is-loading-user-data">
      <div>
        <img
          src="/img/undraw/loading.svg"
          alt="Loading SVG"
        >
        <h3 class="text-center">
          Loading...
        </h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IsLoadingUserData'
}
</script>

<style scoped>
.is-loading-user-data {
  width: 100%;
  height: 72vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.is-loading-user-data img {
  width: 300px;
}
</style>
