<style lang="less">
.page-content .ivu-tabs-nav .ivu-tabs-tab:hover {
  color: #00a874;
}
.highlight {
  font-style: normal;
  font-weight: bold;
  color: #f00;
}
</style>

<template>
  <div class="page-content">
    <Breadcrumb separator=">">
      <BreadcrumbItem>首页</BreadcrumbItem>
      <BreadcrumbItem>正版验证列表</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <span>图书名称:</span>
          <Input v-model="searchForm.title" placeholder="请输入图书名称" style="width: 120px"></Input>
          <span>年级:</span>
          <Select v-model="searchForm.grade_id" style="width:120px" @on-change="search">
            <Option v-for="item in gradeListBaseSelect" :value="item.grade_id" :key="item.grade_id">{{ item.name }}</Option>
          </Select>
          <span>学科:</span>
          <Select v-model="searchForm.subject_id" style="width:120px" @on-change="search">
            <Option v-for="item in subjectListSelect" :value="item.subject_id" :key="item.subject_id">{{ item.name }}</Option>
          </Select>
          <span>验证时间:</span>
          <DatePicker type="date" @on-change="handleGetDateStart" placeholder="选择时间" style="width: 200px"></DatePicker>-
          <DatePicker type="date" @on-change="handleGetDateEnd" placeholder="选择时间" style="width: 200px"></DatePicker>
          <span>用户昵称:</span>
          <Input v-model="searchForm.nickname" placeholder="请输入用户昵称" style="width: 120px"></Input>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-search"
            @click="search"
          >查询</Button>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleReset"
          >重置</Button>
        </div>
        <div class="actions" style="flex:0 0 100px"></div>
      </div>
      <div class="list">
        <Table :loading="verificationListLoading" :columns="verificationListDef" :data="verificationList"></Table>
        <div class="bottom-bar">
          <Page
            show-sizer
            show-total
            :current="searchForm.page_index"
            :total="total_count"
            :page-size="searchForm.page_size"
            @on-page-size-change="pageSizeChange"
            @on-change="pageIndexChange"
          ></Page>
        </div>
      </div>
    </Card>
  </div>
</template>
<script>
var moment = require("moment");
import * as valueAddedApi from "@/api/value-added-manage";
import { mapState, mapGetters } from "vuex";
export default {
  name: "ModuleManage",
  data() {
    return {
      verificationListDef: [
        {
          title: "图书ID",
          key: "book_id",
          align: "center",
          width: 60
        },
        {
          title: "图书名称",
          key: "title",
          align: "left",
          minWidth: 300
        },
        {
          title: "年级",
          key: "grade_id",
          align: "center",
          with: 80,
          render: (h, params) => {
            return h('div',{},this.gradeListMap[params.row.grade_id])
          }
        },
        {
          title: "学科",
          key: "subject_id",
          align: "center",
          with: 100,
          render: (h, params) => {
            return h('div',{},this.subjectListMap[params.row.subject_id])
          }
        },
        {
          title: "用户昵称",
          key: "nickname",
          align: "center",
          with: 100
        },
        {
          title: "验证时间",
          key: "create_time",
          align: "center",
          with: 120
        },
        {
          title: "验证码",
          key: "from_code",
          align: "center",
          with: 100
        }
      ],
      verificationListLoading: false,
      total_count: 0,
      verificationList: [],
      searchForm: {
        title: "",
        grade_id: "",
        subject_id: "",
        nickname: "",
        start_create_time: "",
        end_create_time: "",
        page_size: 10,
        page_index: 1
      }
    };
  },
  computed:{
    ...mapState({
      gradeListMap: state => state.app.gradeListMap,
      subjectListMap: state => state.app.subjectListMap,
    }),
    ...mapGetters(["gradeListBaseSelect","subjectListSelect"])
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetVerificationList();
    },
    handleGetVerificationList(payload = {}) {
      this.verificationListLoading = true;
      valueAddedApi
        .getUserBookverifyList(Object.assign(this.searchForm, payload))
        .then(res => {
          this.verificationListLoading = false;
          this.total_count = res.data.count;
          this.verificationList = res.data.list;
          if (
            this.total_count != 0 &&
            this.searchForm.page_index > 1 &&
            this.verificationList.length == 0
          ) {
            this.searchForm.page_index -= 1;
            this.handleGetVerificationList();
          }
        });
    },
    search() {
      this.searchForm.page_index = 1
      this.handleGetVerificationList();
    },
    handleReset() {
      this.searchForm.title = "";
      this.searchForm.grade_id = "";
      this.searchForm.nickname = "";
      this.searchForm.start_create_time = "";
      this.searchForm.end_create_time = "";
      this.handleGetVerificationList();
    },
    pageSizeChange(pageSize) {
      this.searchForm.page_size = pageSize;
      this.handleGetVerificationList();
    },
    pageIndexChange(pageIndex) {
      this.searchForm.page_index = pageIndex;
      this.handleGetVerificationList();
    },
    handleGetDateStart(val){
      this.searchForm.start_create_time = val
    },
    handleGetDateEnd(val){
      this.searchForm.end_create_time = val
    },
  }
};
</script>

