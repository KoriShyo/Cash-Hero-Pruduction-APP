<template>
  <div class="card shadow mb-4">
    <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
      <h3 class="card-title m-0 font-weight-bold text-primary">{{ title }}</h3>
      <div class="dropdown no-arrow">
        <slot name="action"></slot>
      </div>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
  </div>
</template>

<script>
    export default {
        name: "CashHeroCard",
        props: {
            title: {
                type: String
            }
        }
    }
</script>

<style scoped>
  .mb-4 {
    margin-bottom: 1.5rem !important;
  }

  .shadow {
    box-shadow: 0 .15rem 1.75rem 0 rgba(58, 59, 69, .15) !important;
  }

  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    word-wrap: break-word;
    background-color: #fff;
    background-clip: border-box;
    border: 1px solid #e3e6f0;
    border-radius: .35rem;
  }

  .py-3 {
    padding-bottom: 1rem !important;
  }

  .py-3 {
    padding-top: 1rem !important;
  }

  .align-items-center {
    align-items: center !important;
  }

  .justify-content-between {
    justify-content: space-between !important;
  }

  .flex-row {
    flex-direction: row !important;
  }

  .d-flex {
    display: flex !important;
  }

  .card-header {
    padding: .75rem 1.25rem;
    margin-bottom: 0;
    background-color: #f8f9fc;
    border-bottom: 1px solid #e3e6f0;
  }

  .card-body {
    flex: 1 1 auto;
    padding: 1.25rem;
  }

  .text-primary {
    color: #4e73df !important;
  }

  .font-weight-bold {
    font-weight: 700 !important;
  }

  .m-0 {
    margin: 0 !important;
  }

  .card-title {
    display: inline-block;
    font-size: 18px;
    margin: 0;
    line-height: 1;
  }

  h1, h2, h3, h4, h5, h6 {
    margin-bottom: .5rem;
    font-weight: 400;
    line-height: 1.2;
  }

  h1, h2, h3, h4, h5, h6 {
    margin-top: 0;
    margin-bottom: .5rem;
  }
</style>
