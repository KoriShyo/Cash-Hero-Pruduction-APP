<template>
  <form
    action="javascript:void(0)"
    method="get"
    class="sidebar-form"
  >
    <div class="input-group">
      <input
        type="text"
        name="q"
        class="form-control"
        :placeholder="$t('label.search')"
      >
      <span class="input-group-btn">
        <button
          type="submit"
          name="search"
          id="search-btn"
          class="btn btn-flat"
        ><i class="fa fa-search" />
        </button>
      </span>
    </div>
  </form>
</template>

<script>
export default {
  name: 'AsoraNavbarSearchForm'
}
</script>

<style scoped>

</style>
