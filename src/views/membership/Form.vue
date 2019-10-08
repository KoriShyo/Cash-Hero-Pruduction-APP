<template>
  <div class="row">
    <div class="col-md-12">
      <div class="membership">
        <div class="form-horizontal">
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('name_km') ? 'has-error' : '')">
            <label class="col-sm-4 control-label required">{{ $t('fields.khmerName') }}</label>
            <div class="col-sm-8">
              <input type="text"
                     class="form-control"
                     v-model="membership.name_km"
                     :placeholder="$t('fields.khmerName')"/>
              <span class="label-error"
                    v-if="validations !== null && validations.hasOwnProperty('name_km')">
                {{  validations['name_km'][0] }}
              </span>
            </div>
          </div>

          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('name_en') ? 'has-error' : '')">
            <label class="col-sm-4 control-label required">{{ $t('fields.englishName') }}</label>
            <div class="col-sm-8">
              <input type="text"
                     class="form-control"
                     v-model="membership.name_en"
                     :placeholder="$t('fields.englishName')"/>
              <span class="label-error"
                    v-if="validations !== null && validations.hasOwnProperty('name_en')">
                {{  validations['name_en'][0] }}
              </span>
            </div>
          </div>

          <div class="form-group">
            <label class="col-sm-4 control-label">
              {{ $t('fields.active') }}
            </label>
            <div class="col-sm-8">
              <input type="checkbox" value="true" v-model="membership.active">
            </div>
          </div>

          <div class="form-group">
            <div class="col-sm-offset-4 col-sm-8">
              <template v-if="editable">
                <button @click="onClickUpdate"
                        class="btn btn-primary margin-right-5 btn-sm btn-update">{{ $t('buttons.update') }}
                </button>
              </template>
              <button @click="onClickBack"
                      class="btn btn-default btn-sm btn-back">{{ $t('buttons.cancel') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    export default {
        name: 'FormMembership',
        props: {
            editable: {
                type: Boolean,
                default: true
            }
        },
        data() {
            return {
                membership: {
                    name_km: null,
                    name_en: null,
                    active: true,
                },
                uuid: null,
                validations: null
            }
        },
        methods: {
            getMembership() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/membership/get-membership', {
                    uuid: this.uuid
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.membership = response.data.data
                    }
                })
            },
            onClickBack() {
                this.$router.push({
                    name: 'Membership'
                })
            },
            onClickUpdate() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/membership/store', this.membership)
                    .then((response) => {
                        if (response.data.code === 1) {
                            this.$toastr('success', 'The request was processed', 'Membership')
                            this.onClickBack()
                        }
                        if (response.data.code === 0) {
                            this.validations = response.data.message
                        }
                    })
            }
        },
        mounted() {
            this.$nextTick(() => {
                if (this.$route.params.hasOwnProperty('uuid')) {
                    this.uuid = this.$route.params.uuid
                    this.getMembership()
                }
                if (!this.editable) {
                    $('input').attr('disabled', 'disabled')
                }
            })
        }
    }
</script>

<style scoped>

</style>
