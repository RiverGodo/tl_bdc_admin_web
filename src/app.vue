<template>
    <div id="main" class="app-main">
        <router-view></router-view>
    </div>
</template>

<script>
import { mapActions } from "vuex";
import Cookies from 'js-cookie';
export default {
    mounted() {
        //初始化通用数据
        // this.getCityList();
        // this.getSubjectList();
        // this.getYearsList();
        //this.getGradeList();
        // this.getQuestionCategoryList();
        // this.getCategoryTypeList();
        // this.getOrderExamList();
        this.getResourceTypeList()
        console.log(process.env.NODE_ENV);
        // console.log(process.env.WP_APP_VERSION); 
    },
    beforeDestroy() {

    },
    methods: {
        // ...mapActions(["getCityList",
        //     "getGradeList",
        //     "getSubjectList",
        //     "getYearsList",
        //     "getQuestionCategoryList",
        //     "getCategoryTypeList",
        //     "getOrderExamList"
        //     ])
        ...mapActions([
            "getResourceTypeList"
        ])
    }
};
</script>

<style>
.app-main {
  width: 100%;
  height: 100%;
}
</style>
