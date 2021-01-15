<template>
  <x-box :title="$t('label.showOrHideColumns')">
    <div class="row">
      <div class="col-md-12">
        <div class="row">
          <div class="col-md-5">
            <div class="row">
              <div class="col-md-12">
                <input type="text" class="form-control"/>
              </div>
              <div class="col-md-12">
                <draggable
                  class="list-group"
                  :list="invisible"
                  group="column">
                  <div
                    class="list-group-item"
                    v-for="(column, nInvisible) in invisible"
                    :key="nInvisible"
                  >
                    {{ nInvisible + 1 }} - {{ column['column_name_' + $i18n.locale] }}
                  </div>
                </draggable>
              </div>
            </div>
          </div>
          <div class="col-md-2"></div>
          <div class="col-md-5">
            <div class="row">
              <div class="col-md-12">
                <input type="text" class="form-control"/>
              </div>
              <div class="col-md-12">
                <draggable
                  class="list-group"
                  :list="visible"
                  group="column">
                  <div
                    class="list-group-item"
                    v-for="(column, nVisible) in visible"
                    :key="nVisible"
                  >
                    {{ nVisible + 1 }} - {{ column['column_name_' + $i18n.locale] }}
                  </div>
                </draggable>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-12">
        <hr/>
      </div>
      <div class="col-md-12">
        <div class="text-center">
          <button class="btn btn-default margin-r-5">Back</button>
          <button class="btn btn-primary text-center margin-right-5">Reset</button>
          <button class="btn btn-info text-center" @click="onSubmit">Submit</button>
        </div>
      </div>
    </div>
  </x-box>
</template>

<script>
import draggable from 'vuedraggable'

export default {
  name: "SwitchTableColumn",
  metaInfo() {
    return {
      title: this.$t('string.switchTableColumn'),
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    }
  },
  components: {draggable},
  data() {
    return {
      visible: [],
      invisible: []
    }
  },
  methods: {
    async getList() {
      await this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/filter-table-column/get-list', {
        model_type: 'loan'
      }).then(({data}) => {
        if (data.data) {
          const result = data.data
          this.visible = result.visible
          this.invisible = result.invisible
        }
      })
    },
    onSubmit() {
      this.$isLoading(true)
      this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/filter-table-column/order-list', {
        model_type: 'loan',
        visible: this.visible.map(column => column.id)
      }).then(({data}) => {
        if (data.data) {
          this.showToastr()
        }
      }).finally(() => {
        this.$isLoading(false)
      })
    }
  },
  mounted() {
    this.getList()
  }
}
</script>

<style scoped>
.list-group-item {
  cursor: move;
}

hr {
  border-top: 1px solid #f7f7f7;
}
</style>
