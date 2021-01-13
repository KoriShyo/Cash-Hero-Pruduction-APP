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
                <select multiple class="form-control" size="20">
                  <option v-for="(column, key) in visible" :key="key">{{ key+ 1 }} - {{ column['column_name_' + $i18n.locale] }}</option>
                </select>
              </div>
            </div>
          </div>
          <div class="col-md-2">
            <div class="switch-block-buttons">
              <button class="btn btn-default btn-block text-center">
                <i class="fa fa-chevron-right"></i>
              </button>
              <button class="btn btn-default btn-block text-center">
                <i class="fa fa-chevron-left"></i>
              </button>
            </div>
          </div>
          <div class="col-md-5">
            <div class="row">
              <div class="col-md-12">
                <input type="text" class="form-control"/>
              </div>
              <div class="col-md-12">
                <select multiple class="form-control" size="20">
                  <option v-for="(column, key) in visible" :key="key">{{ key+ 1 }} - {{ column['column_name_' + $i18n.locale] }}</option>
                </select>
              </div>
              <div class="col-md-12">
                <div class="row">
                  <div class="col-md-6">
                    <button class="btn btn-default btn-block text-center">
                      <i class="fa fa-arrow-up"></i>
                    </button>
                  </div>
                  <div class="col-md-6">
                    <button class="btn btn-default btn-block text-center">
                      <i class="fa fa-arrow-down"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-12"><hr/></div>
      <div class="col-md-12">
        <div class="text-center">
          <button class="btn btn-default text-center margin-right-5">Reset</button>
          <button class="btn btn-info text-center">Submit</button>
        </div>
      </div>
      <div class="col-md-12"><hr/></div>
      <div class="col-md-12">
        <button class="btn btn-default">Back</button>
      </div>
    </div>
  </x-box>
</template>

<script>
export default {
  name: "SwitchTableColumn",
  data () {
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
    }
  },
  mounted() {
    this.getList()
  }
}
</script>

<style scoped>
.switch-block-buttons {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
}
hr {
  border-top: 1px solid #f7f7f7;
}
</style>
