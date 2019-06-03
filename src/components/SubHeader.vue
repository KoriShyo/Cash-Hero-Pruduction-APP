<template>
    <section class="content-header d-sm-none">
        <h1>
            {{ title }}
            <small>{{ $t('cashhero.desc') }}</small>
        </h1>
        <ol class="breadcrumb">
            <li>
                <router-link :to="{path: $route.path}">
                    <i class="fa fa-dashboard"></i> {{ title }}
                </router-link>
            </li>
            <li class="active">{{ $t('label.here') }}</li>
        </ol>
    </section>
</template>

<script>
    export default {
        name: "SubHeader",
        props: {
            title: {
                type: String
            }
        }
    }
</script>

<style scoped>
    .d-sm-none {
        display: block !important;
    }
    @media (max-width: 767px) {
        .d-sm-none {
            display: none !important;
        }
    }
</style>
