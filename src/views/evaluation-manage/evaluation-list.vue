<template>
  <div class="page-content daily-english">
    <Breadcrumb separator=">">
      <BreadcrumbItem>测评管理</BreadcrumbItem>
      <BreadcrumbItem>测评记录</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <!-- <Row>
        <Col span="18">
          <Form ref="formInline" :labelWidth="80" inline>
            <FormItem prop="user" label="测评题ID">
             <Input v-model="evaluationRecordListSearchForm.exercise_id" placeholder="测评题ID搜索"></Input>
            </FormItem>
            <FormItem prop="user" label="测评题名称">
              <Input v-model="evaluationRecordListSearchForm.name" placeholder="测评题名称搜索"></Input>
            </FormItem>
            <FormItem prop="user" label="创建人姓名">
              <Input v-model="evaluationRecordListSearchForm.realname" placeholder="创建人姓名搜索"></Input>
            </FormItem>
          </Form>
        </Col>
        <Col span="6">
          <Button class="f-r" type="primary" icon="search" @click="handleGetEvaluationList">搜索</Button>
          <Button class="f-r m-r" type="warning" icon="refresh" @click="handleRefresh">重置</Button>
        </Col>
      </Row>-->
      <div class="top-bar" style="padding-bottom:15px">
        <div class="options">
          <span class="margin-left-10">微信昵称:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="evaluationRecordListSearchForm.nickname"
            placeholder="微信昵称搜索"
            width="120"
          ></Input>
          <span class="margin-left-10">真实姓名:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="evaluationRecordListSearchForm.realname"
            placeholder="真实姓名搜索"
            width="120"
          ></Input>
          <span class="margin-left-10">测评题名称:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="evaluationRecordListSearchForm.name"
            placeholder="测评题名称搜索"
            width="120px"
          ></Input>
          <span class="margin-left-10">性别:</span>
          <Select v-model="evaluationRecordListSearchForm.sex" style="width:200px">
            <Option v-for="item in sexList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select>
          <!-- <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="evaluationRecordListSearchForm.realname"
            placeholder="创建人姓名搜索"
            width="120px"
          ></Input>-->

          <Button
            type="primary"
            class="btn_search"
            icon="ios-search"
            @click="handleGetEvaluationList()"
          >查询</Button>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleRefresh"
          >重置</Button>
        </div>
        <div class="actions">
          <!-- <Button type="primary" @click="goAddExamPage()">创建试卷</Button> -->
        </div>
      </div>
      <Table
        border
        ref="selection"
        :columns="evaluationRecordListTableHeader"
        :data="evaluationRecordList"
      ></Table>
      <div class="m-t needTableFooterHeight">
        <Page class="f-r" :total="evaluationRecordListTotal" :current="currentPage" @on-change="pageOnChange"></Page>
      </div>
    </Card>
    <report-modal ref="reportModal" :reportList="currentReportList"></report-modal>
  </div>
</template>

<script>
import * as evaluationApi from "@/api/evaluation-manage.js";
import * as reportApi from "@/api/report.js";
import util from "@/libs/util";
import { mixin } from "./evaluationTableConfig";
import reportModal from "./modal/report-modal";
export default {
  name: "evaluationList",
  mixins: [mixin],
  data() {
    return {
      evaluationRecordList: [],
      evaluationRecordListTotal: 0,
      evaluationRecordListSearchForm: {
        exercise_id: "",
        name: "",
        nickname:"",
        realname: "",
        page_index: 1,
        page_size: 10
      },
      currentPage:1,
      currentReportList: [],
      sexList: [
        // { value: 0, label: "未知" },
        { value: 1, label: "男" },
        { value: 2, label: "女" }
      ]
    };
  },
  components: {
    reportModal
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetEvaluationList();
    },
    handleGetEvaluationList(paramObj = {page_index:1}) {
      this.currentPage = paramObj.page_index
      this.evaluationRecordListSearchForm = util.deleteNullKeyInObj(
        this.evaluationRecordListSearchForm
      );
      evaluationApi
        .getEvalutionRecordList(
          Object.assign(this.evaluationRecordListSearchForm, paramObj)
        )
        .then(res => {
          this.evaluationRecordList = res.data.rows;
          this.evaluationRecordListTotal = res.data.count;
        });
    },
    pageOnChange(page_index) {
      this.currentPage = page_index
      this.handleGetEvaluationList({ page_index });
    },
    handleRefresh() {
      this.evaluationRecordListSearchForm = {
        exercise_id: "",
        name: "",
        realname: "",
        sex: "",
        page_index: 1,
        page_size: 10
      };
      this.handleGetEvaluationList();
    },
    getEvaluationList(param) {
      reportApi
        .getAnswerPapers({
          evaluate_id: param.exercise_id,
          user_id: param.user_id
        })
        .then(res => {
          if (res.res_code === 1) {
            res.data.rows.forEach((v, index) => {
              res.data.rows[index].name =
                res.data.rows[index].name + `第${index + 1} 阶段`;
            });
            this.currentReportList = [param].concat(res.data.rows);
            this.$refs.reportModal.showReportModal = true;
          }
        });
    },
    handleOpenConfirm(params){
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该条测评记录吗？",
        onOk: res => {
          evaluationApi.delUserEvalution({user_id:params.user_id}).then(res=>{
            if(res.res_code == 1){
              this.$Message.success("删除成功")
              this.handleGetEvaluationList();
            }else{
              this.$Message.error("删除失败")
            }
          })
        }
      });
    }
  }
};
</script>

<style>
</style>