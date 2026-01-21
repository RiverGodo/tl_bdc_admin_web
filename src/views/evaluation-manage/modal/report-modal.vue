<template>
  <div>
    <Modal v-model="showReportModal" title="方案阶段" width="1000px">
    <!-- <Table border  :columns="reportTableHeader" :data="reportList"></Table> -->
    微信名称：{{reportList.length?reportList[0].nickname ? reportList[0].nickname : '':''}} 
    &nbsp;&nbsp;&nbsp;&nbsp;真实姓名：{{reportList.length?reportList[0].realname?reportList[0].realname:'':''}}
    <Table border :columns="evaluationTableHeader" :data="reportList"></Table>
    <p slot="footer">
      <Button type="primary" @click="showReportModal = false">确定</Button>
    </p>
  </Modal>
    <Modal class="my-modal" v-model="showReportModalSecond" title="测评报告" width="1000px">
      <Table border :columns="reportTableHeader" :data="reportListDetail"></Table>
    </Modal>
    <Modal class="my-modal" v-model="showReportModalForAnswer" :mask-closable="false" title="答题详情" width="1000px">
      <div slot="close"></div>
      正确率：{{reportAnswerDetailCorrectRate*100}} % &nbsp;&nbsp;&nbsp;&nbsp; 答题总时间：{{Math.floor(reportAnswerDetailSumAnswerTime / 60)}} min {{reportAnswerDetailSumAnswerTime % 60}} S
      <Table border :columns="AnswerDetailTableHeader" :data="reportAnswerDetailList"></Table>
      <div class="m-t needTableFooterHeight">
        <Page class="f-r" :current="searchAnswerDetail.page_index+1" :total="reportAnswerDetailTotal" :page-size="10"  @on-change="pageOnChangeForAnswerModal"></Page>
      </div>
       <div slot="footer">
         <Button type="primary" @click="handleCloseMadalForAnswer">确定</Button>
       </div>
    </Modal>
  </div>
</template>

<script>
import * as reportApi from "@/api/report.js";
export default {
  name: "reportModal",
  props: {
    reportList: {
      default: () => {
        return [];
      }
    }
  },
  data() {
    return {
      evaluationTableHeader: [
        {
          title: "名称",
          key: "name"
        },
        {
          title: "操作",
          key: "action",
          render: (h, params) => {
            return [h(
              "a",
              {
                on: {
                  click: () => {
                    this.getReportDetail(params.row, params.index);
                  }
                }
              },
              "查看报告"
            ),h(
              "a",
              {
                style:{
                  "margin-left":"10px"
                },
                on: {
                  click: () => {
                    this.getReportAnswerDetail(params.row, params.index);
                  }
                }
              },
              "查看答题详情"
            )]
          }
        }
      ],
      reportTableHeader: [
        {
          title: "测评报告ID",
          key: "id",
          width: 80
        },
        {
          title: "知识点名称",
          key: "name",
          width: 150
        },
        {
          title: "掌握程度",
          key: "md",
          width: 100
        },
        {
          title: "成绩指数",
          key: "index",
          width: 100
        },
        {
          title: "描述",
          key: "index_des"
        },
        {
          title: "报告时间",
          key: "create_time",
          width: 200
        }
      ],
      AnswerDetailTableHeader:[
        {
          title: "题目",
          key: "title",
          render:(h,params)=>{
            if(params.row.title){
               return h("div",{domProps:{
              innerHTML:`<a href=http://yytfk.xuege100.com/#/questionBankManage/AddQuestion?qid=${params.row.question_id} target='_blank'>`+params.row.title+`</a>`//渲染html内容
            }})
            }else{
               return h("div",{domProps:{
              innerHTML:`<a href=http://yytfk.xuege100.com/#/questionBankManage/AddQuestion?qid=${params.row.question_id} target='_blank'>`+params.row.description+`</a>`//渲染html内容
            }})
            }
           
          }
        },
        {
          title: "TL指数",
          key: "tl",
          width: 100
        },
        {
          title: "知识点",
          key: "knowledge_point_id",
          width: 120,
          render:(h,params) => {
            return h('div',{},this.knowledgePointLevel1List[params.row.knowledge_point_id])
          }
        },
        {
          title: "他的答案",
          key: "my_answer",
          width: 100,
          render:(h,params) => {
            if(params.row.group_type == 1){
              return h('div',{
              domProps:{
                innerHTML:params.row.my_answer
              }
            })
            }
            if(params.row.group_type == 2){
              let answer = []
              if(params.row.my_answer){
                JSON.parse(params.row.my_answer).forEach(v => {
                  answer.push(v.my_answers)
                })
                return h('div',{},answer)
              }
            }
            
          }
        },
        {
          title: "正确答案",
          key: "answer",
          width: 100,
          render:(h,params) => {
            if(params.row.group_type == 1){
              return h('div',{
              domProps:{
                innerHTML:params.row.answer
              }
            })
            }
            if(params.row.group_type == 2){
              let answer = []
              if(params.row.answer){
                 JSON.parse(params.row.answer).forEach(v => {
                answer.push(v.answer)
              })
              return h('div',{},answer)
              }
             
            }
            
          }
        },
        {
          title: "做题时间",
          key: "answer_time",
          width: 120,
          render:(h,params) => {
            return h('div',{},(params.row.answer_time ? params.row.answer_time : 0) + ' S')
          }
        }
      ],
      showReportModal: false,
      showReportModalSecond:false, // 查看报告
      reportListDetail:[],
      searchAnswerDetail:{
        type: 1,
        object_id:0,
        page_index:0,
        page_size:10
      },
      reportAnswerDetailList:[],
      reportAnswerDetailTotal:0,
      reportAnswerDetailSumAnswerTime:0,
      reportAnswerDetailCorrectRate:0,
      showReportModalForAnswer:false, // 答题记录
      knowledgePointLevel1List:{
        2:"主旨大意",
        3:"细节理解",
        4:"推理判断",
        5:"词义猜测",
        6:"7选5",
      }
    };
  },
  methods: {
    getReportDetail(param, index) {
      // console.log(param, index);
      let params = {
        type: index == 0 ? 1 : 2,
        object_id:param.id
      }
      reportApi.getReportList(params).then(res => {
        this.reportListDetail = res.data
        this.showReportModalSecond = true
      });
    },
    getReportAnswerDetail(param, index){
      let params = {
        type: index == 0 ? 1 : 2,
        object_id:param.id,
        page_index:0
      }
      reportApi.getAnswerList(Object.assign(this.searchAnswerDetail,params)).then(res => {
        this.showReportModalForAnswer = true
        this.reportAnswerDetailList = res.data.list
        this.reportAnswerDetailTotal = res.data.count
        this.reportAnswerDetailSumAnswerTime = res.data.sum_answer_time
        this.reportAnswerDetailCorrectRate = res.data.correct_rate
      });
      
    },
    pageOnChangeForAnswerModal(page){
      let params = {
        page_index : page - 1
      }
      reportApi.getAnswerList(Object.assign(this.searchAnswerDetail,params)).then(res => {
        this.showReportModalForAnswer = true
        this.reportAnswerDetailList = res.data.list
        this.reportAnswerDetailTotal = res.data.count
        this.reportAnswerDetailSumAnswerTime = res.data.sum_answer_time
        this.reportAnswerDetailCorrectRate = res.data.correct_rate
      });
    },
    handleCloseMadalForAnswer(){
      this.searchAnswerDetail.page_index = 0
      this.showReportModalForAnswer = false
    }
  }
};
</script>

<style>
.my-modal{z-index:1002}
</style>