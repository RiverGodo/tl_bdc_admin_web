<style lang="less">
@import "../../styles/loading.less";
@import "../../styles/question.less";
.common-dialog.question-list-modal {
  .ivu-modal {
      min-width: 900px;
  }
}
</style>

<template>
    <Modal class="common-dialog daily-english question-list-modal"
        v-model="showModal"
        title="选择已有试题">
        <div class="options">
            <Select v-model="searchOption.category_id" style="width:150px" @on-change="search(true)">
                <Option v-for="item in questionCategoryListDef" :value="item.category_id" :key="item.category_id">{{ item.category_name }}</Option>
            </Select>
            <Select class="margin-left-10" v-model="searchOption.level" style="width:100px" @on-change="search(true)">
                <Option v-for="item in levelListSelect" :value="item.level" :key="item.level">{{ item.name }}</Option>
            </Select>
        </div>
        <div class="list question-list" style="margin-top:20px;">
            <p class="list-info"><Icon type="ios-book"></Icon>当前试题<span>（{{questionCount?questionCount:"0"}}）</span></p>
            <div class="question" v-for="(groupQues,idx) in questionList" :key="idx">
                <div class="question-top-bar">
                    <div class="title-bar">
                        <div class="title">
                            标题/来源：{{groupQues.from}}
                        </div>
                        <div class="date">
                            日期：{{groupQues.create_time | formatDate}}
                        </div>
                    </div>
                    <div class="info-bar">
                        <div class="info">
                            题号：{{groupQues.question_id}}，题型：{{groupQues.category_name}}，难度：
                            <Rate disabled v-model="groupQues.level"></Rate>
                        </div>
                        <div class="btn-group">
                            <template v-if="!groupQues.isAdd">
                                <Button size="small" type="info" icon="plus" @click="addQuestionToExam(groupQues)">
                                    <span>加入试卷</span>
                                </Button>
                            </template>
                            <template v-else>
                                <Button size="small" type="ghost">
                                    <span>已经加入</span>
                                </Button>
                            </template>
                        </div>
                    </div>
                </div>
                <div class="content" @click="showAnswerDiv(idx)">
                    <div v-if="groupQues.question_article_url">听力地址：
                        <div>{{groupQues.question_article_url}}</div>
                    </div>
                    <div class="aritcle" v-html="groupQues.question_article_content" >

                    </div>
                    <div class="ques">
                        <div v-for="ques in groupQues.questions" :key="ques.question_id" 
                    v-html="ques.quesHtml"></div>
                    </div>
                    <div class="answer" v-show="groupQues.showAnswer">
                        <div>答案:</div>
                        <div v-for="ques in groupQues.questions" :key="ques.question_id">
                            {{ques.answer?ques.answer[0]:""}}
                        </div>
                    </div>
                    <div class="analysis" v-show="groupQues.showAnswer">
                        <div>解析:</div>
                        <div v-for="ques in groupQues.questions" :key="ques.question_id" v-html="ques.analysisHtml">
                        </div>
                    </div>
                    <Spin fix v-if="questionListLoading">
                        <Icon type="load-c" size=18 class="demo-spin-icon-load"></Icon>
                        <div>读取信息中...</div>
                    </Spin>
                </div>
            </div>
            <Row class="bottom-bar" type="flex" justify="space-between">
                <Col span="4">
                </Col>
                <Col span="20" style="text-align:right">
                  <Page 
                show-total 
                show-sizer
                :current="searchOption.page_index"
                :total="questionCount"
                :page-size="searchOption.page_size" 
                :page-size-opts="searchOption.page_size_opts" 
                @on-page-size-change="pageSizeChange" 
                @on-change="pageIndexChange" >
                </Page> 
                </Col>
            </Row>
            <Spin fix v-if="questionListLoading">
                <Icon type="load-c" size=18 class="demo-spin-icon-load"></Icon>
                <div>读取信息中...</div>
            </Spin>
        </div>
        <div slot="footer">
            <Button type="ghost" size="large" @click="showModal = false" >返回</Button>
        </div>
    </Modal>
</template>

<script>
import { mapActions, mapState } from "vuex";
var moment = require("moment");
export default {
  name: "questionListModal",
  components: {},
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    qidList:{
       type: Array,
       default:[]
    }
  },
  data() {
    return {
      showModal:false,
    };
  },
  filters: {
    formatDate: function(value) {
      if (!value) return "";
      return moment(value).format("YYYY-MM-DD");
    }
  },
  watch: {
    isShow: function(value) {
      if (value) {
        this.showModal = value;
      }
    },
    showModal: function(value) {
      if (!value) {
        this.$emit("closeModal");
      }
    },
    qidList:function(value){
        this.$store.commit("setModalQuestionListAddState", value);
    }
  },
  computed: {
    ...mapState({
      questionCategoryListDef: state => state.deQuestion.questionCategoryList,
      levelListSelect: state => state.deQuestion.levelListSelect,
      searchOption: state => state.deModalQuestion.searchOption,
      questionList: state => state.deModalQuestion.questionList,
      questionListLoading: state => state.deModalQuestion.questionListLoading,
      questionCount: state => state.deModalQuestion.questionCount
    }),
  },
  mounted() {
    this.init();
  },
  methods: {
    ...mapActions(["getModalQuestionList"]),
    init() {
      if (this.questionList.length == 0) {
        this.getModalQuestionList(this.qidList);
      }    
    },
    showAnswerDiv(idx){
      this.$store.commit("setModalQuestionListAnswerState", idx);
    },
    addQuestionToExam(ques){
        let q = JSON.parse(JSON.stringify(ques));
        console.log(q);
        this.$store.commit("addQuestionToExam", q);
    },
    search(init) {
      if(init){
        this.$store.commit("setModalQuestionPageIndex", 1);
      }
      this.getModalQuestionList(this.qidList);
    },
    pageIndexChange(page) {
        if (page != this.searchOption.page_index) {
            this.$store.commit("setModalQuestionPageIndex", page);
            this.search();
        }
    },
    pageSizeChange(pageSize) {
        if (pageSize != this.searchOption.page_size) {
        this.$store.commit("setModalQuestionPageSize", pageSize);
            this.search();
        }
    }
  }
};
</script>