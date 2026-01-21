<style lang="less" scoped>
.page-content .ivu-tabs-nav .ivu-tabs-tab:hover {
  color: #00a874;
}
.highlight {
  font-style: normal;
  font-weight: bold;
  color: #f00;
}
.topDes {
  margin-top: 10px;
  height: 40px;
  span {
    display: inline-block;
    margin-right: 20px;
  }
}
.chapterWrapper {
  text-align: center;
  margin-bottom: 100px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  .chapterWrapperLine {
    display: flex;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-top: none;
    .chapterItem {
      cursor: pointer;
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .chapterItemAction {
      flex-basis: 300px;
      span {
        color: rgb(41, 141, 248);
        cursor: pointer;
      }
    }
  }
  .chapterWrapperLine:nth-child(2n) {
    height: 100px;
    line-height: 100px;
    font-size: 12px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  }
}
</style>
<template>
  <div class="page-content">
    <Breadcrumb separator=">">
      <BreadcrumbItem>词库管理</BreadcrumbItem>
      <BreadcrumbItem>词书列表</BreadcrumbItem>
      <BreadcrumbItem>词汇管理</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <strong>词书名称：{{wordbaseInfo.group_name}}</strong>
      <div class="topDes">
        <span>学段：{{wordbaseInfo.group_type | stage}}</span>
        <span>年级：{{wordbaseInfo.type | type}}</span>
        <span>价格：{{wordbaseInfo.price === 0 ? '免费': wordbaseInfo.price}}</span>
      </div>
      <div class="top-bar">
        <div class="options">
          <Select
            v-model="searchForm.isExplains"
            placeholder="选择释义情况"
            style="width:120px"
            @on-change="handleGetChapterWordList"
          >
            <Option
              v-for="item in params.isExplainsList"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
          <Input v-model="searchForm.word" placeholder="请输入单词" style="width: 120px"></Input>
          <div style="display:inline-block">
            <Button
              type="primary"
              style="margin:1px 0 0 10px;"
              class="btn_search"
              icon="ios-search"
              @click="handleGetChapterWordList"
            >查询</Button>
            <Button
              type="primary"
              style="margin:1px 0 0 10px;"
              class="btn_search"
              icon="ios-refresh"
              @click="handleReset"
            >重置</Button>
          </div>
        </div>
        <div class="actions">
          <Button type="ghost" @click="handleGetExplains()">获取释义</Button>
          <Button type="primary" icon="plus" @click="addNewChapterState = true">添加章节</Button>
        </div>
      </div>
      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总词数&nbsp;（
          <span>{{wordbaseInfo.count}}</span>&nbsp;）&nbsp;个，
          未释义&nbsp;（
          <span style="color:orange">{{wordbaseInfo.no_explains_count}}</span>&nbsp;）&nbsp;个
        </p>
        <!-- 章节列表 -->
        <div class="chapterWrapper" v-for="(item,index) in wordChapterList" :key="index">
          <div class="chapterWrapperLine">
            <div class="item chapterItem"><strong>第{{index+1}}章节 </strong>&nbsp;&nbsp;<span style="font-size:13px">(总词数：{{item.word_count}}个)</span> </div>
            <div class="item chapterItemAction" style="border-left:1px solid rgba(0, 0, 0, 0.1)">操作</div>
          </div>
          <div class="chapterWrapperLine">
            <div class="item chapterItem">
              <h2>{{item.name}}</h2>
            </div>
            <div class="item chapterItemAction" style="border-left:1px solid rgba(0, 0, 0, 0.1)">
              <span v-show="index != 0" @click="handleMove(item.id,1)">上移</span> &nbsp;
              <span v-show="index+1 != wordChapterList.length" @click="handleMove(item.id,-1)">下移</span> &nbsp;
              <span @click="handleAdd(item.id)">添加词汇</span> &nbsp;
              <span @click="addWordChapterId = item.id;updateChapterState=true">修改章节名称</span>&nbsp;
              <span @click="handleDeleteChapter(item.id)">删除章节</span>
            </div>
          </div>
          <div class="chapterWrapperLine" v-if="currentChapterId != item.id">
            <div class="item chapterItem" @click="showChapterWords(item)">
              展开词汇列表 &nbsp;&nbsp;&nbsp;<img width="16" src="http://everyday-en.oss-cn-beijing.aliyuncs.com/base/arrow.png" alt=""></div>
            <div class="item chapterItemAction"></div>
          </div>
          <div style="border-left:1px solid rgba(0, 0, 0, 0.1);border-right:1px solid rgba(0, 0, 0, 0.1);">
            <Table
              v-if="currentChapterId == item.id"
              width="100%"
              @on-select="selectRow"
              @on-select-all="selectRow"
              :loading="wordListLoading"
              :columns="wordListDef"
              :data="wordList"
            ></Table>
            <div class="bottom-bar" v-if="currentChapterId == item.id">
              <Button
                type="primary"
                @click="handleChangeOrder"
                style="float:left"
              >{{changeOrderBtn}}</Button>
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
          <div
            class="chapterWrapperLine"
            style="height:50px;line-height:50px"
            v-if="currentChapterId == item.id"
          >
            <div class="item chapterItem" @click="showChapterWords(-1)">
              收起词汇列表 &nbsp;&nbsp;&nbsp;<img style="transform:rotate(180deg)" width="16" src="http://everyday-en.oss-cn-beijing.aliyuncs.com/base/arrow.png" alt="">
              </div>
            <div class="item chapterItemAction"></div>
          </div>
        </div>
      </div>
    </Card>
    <audio ref="myAudio" style="display:none" :src="currrentSound"></audio>
    <change-word-modal
      :explandata="explandata"
      :title="windtitle"
      :type="windtype"
      :is-show="showChangeWordDialog"
      @refreshList="handleGetChapterWordList"
      :wordinfo="wordsingleList"
      @closeModal="showChangeWordDialog=false"
    ></change-word-modal>
    <add-word-modal
      :type="1"
      :chapterId="addWordChapterId"
      :addData="[wordbaseInfo.group_type,wordbaseInfo.type,wordbaseInfo.price,wordbaseInfo.group_name]"
      :is-show="showAddWordDialog"
      @closeAdd="showAddWordDialog=false;handleGetChapterWordList()"
    ></add-word-modal>
    <!-- 添加章节 -->
    <Modal
      v-model="addNewChapterState"
      title="添加章节"
    >
      <Form inline :labelWidth="80">
        <FormItem label="章节名称:">
          <Input type="text" v-model="newChapterName" placeholder="请输入新章节名称" style="width:400px"></Input>
        </FormItem>
      </Form>
      <div class="slotfoot" slot="footer">
        <Button style="float:right" type="ghost" size="large" @click="handleCancel">取消返回</Button>
        <Button
          type="primary"
          size="large"
          @click="handleAddChapter"
        >添加章节</Button>
      </div>
    </Modal>
    <!-- 修改章节名称 -->
    <Modal
      v-model="updateChapterState"
      title="修改章节名称"
    >
      <Form inline :labelWidth="80">
        <FormItem label="章节名称:">
          <Input type="text" v-model="newChapterName" placeholder="请输入新章节名称" style="width:400px"></Input>
        </FormItem>
      </Form>
      <div class="slotfoot" slot="footer">
        <Button style="float:right" type="ghost" size="large" @click="handleCancel">取消返回</Button>
        <Button
          type="primary"
          size="large"
          @click="handleUpdateChapter"
        >确定更新</Button>
      </div>
    </Modal>
  </div>
</template>

<script>
import * as wordbaseApi from "@/api/wordbase.js";
import { mapState } from "vuex";
import AddWordModal from "../modal-components/add-word";
import ChangeWordModal from "../modal-components/change-word";
export default {
  data() {
    return {
      windtitle: "",
      showChangeWordDialog: false,
      showAddWordDialog: false,
      explandata: [],
      wordsingleList: {},
      windtype: 1,
      newChapterName: "",
      addNewChapterState: false,
      updateChapterState:false,
      searchForm: {
        group_id: 0, // 词库id
        chapter_id: -1, // 章节id
        isExplains: -1, // 1 已释义 0 未释义
        word: "", //单词
        page_index: 1,
        page_size: 100
      },
      params: {
        isExplainsList: [
          { value: 0, label: "未释义" },
          { value: 1, label: "已释义" }
        ]
      },
      total_count: 0,
      wordbaseInfo: {},
      wordList: [],
      wordChapterList: [],
      currentChapterId: -1, // 当前展示的章节id
      addWordChapterId: -1, //添加单词的章节id
      wordListDef: [
        {
          type: "selection",
          width: 60,
          align: "center"
        },
        {
          title: "序号",
          key: "orderby",
          align: "center",
          width: 100,
          render: (h, params) => {
            if (this.showOrderInput) {
              return h("Input", {
                props: {
                  value: params.row.orderby,
                  size: "small"
                },
                style: {
                  width: "80px"
                },
                on: {
                  "on-change": e => {
                    // 修改序号
                    let value = Number(e.target.value);
                    for (const word of this.wordList) {
                      if (word.id == params.row.id) {
                        word.orderby = value;
                        console.log(word.id);
                        break;
                      }
                    }
                  }
                }
              });
            } else {
              return h("span", {}, params.row.orderby);
            }
          }
        },
        {
          title: "词汇",
          key: "word",
          align: "center",
          width: 200
        },
        {
          title: "音标",
          key: "us_phonetic",
          align: "center",
          width: 150,
          render:(h,param)=>{
            let us_phonetic ;
            if(param.row.us_phonetic){
              us_phonetic = `[${param.row.us_phonetic}]`
            }else{
              us_phonetic = `暂无`
            }
            return h('span',{},us_phonetic)
          }
        },
        {
          title: "发音",
          key: "us_sound",
          align: "center",
          width: 60,
          render: (h, params) => {
            return h("img", {
              attrs: {
                src:
                  "http://tlw-web-static-file.oss-cn-beijing.aliyuncs.com/bdc_admin/icons/sound.png"
              },
              style: {
                width: "22px",
                cursor: "pointer"
              },
              on: {
                click: () => {
                  this.currrentSound = params.row.us_sound;
                  setTimeout(() => {
                    this.$refs.myAudio.play();
                  }, 500);
                }
              }
            });
          }
        },
        {
          title: "释义",
          key: "explains",
          align: "center",
          minWidth: 500,
          render:(h,params)=> {
            let str = params.row.explains
            if(str.length > 40){
              str = str.substring(0,40)+'...'
            }
            return h('div',{
              style:{
                overflow: 'hidden',
                textOverflow:'ellipsis',
                whiteSpace: 'nowrap',
              }
            },str)
          }
        },
        {
          title: "操作",
          key: "action",
          align: "left",
          fixed: "right",
          width: 250,
          render: (h, params) => {
            return h("div", [
              h(
                "Button",
                {
                  props: {
                    type: "text",
                    size: "small"
                  },
                  style: {
                    color: "#1975E0",
                    padding: "0px",
                    marginRight: "15px"
                  },
                  on: {
                    click: () => {
                       this.windtype = 2
                      this.windtitle = "查看单词详情"
                      this.wordsingleList = params.row
                       this.showChangeWordDialog = true
                      // this.handleSelectCurrentOrder(params.row);
                    }
                  }
                },
                "查看/修改"
              ),
              h(
                "Button",
                {
                  props: {
                    type: "text",
                    size: "small"
                  },
                  style: {
                    color: "#1975E0",
                    padding: "0px",
                    marginRight: "15px"
                  },
                  on: {
                    click: () => {
                      this.handleDeleteWord(params.row);
                    }
                  }
                },
                "删除"
              )
            ]);
          }
        }
      ],
      wordListLoading: false,
      currrentSound: "222",
      showOrderInput: false,
      changeOrderBtn: "修改排序"
    };
  },
  components: {
    ChangeWordModal,
    AddWordModal
  },
  computed: {
    ...mapState({
      stageList: state => state.app.school_stage_list,
      typeList: state => state.app.school_grade_list
    })
  },
  filters: {
    stage: param => {
      if (param == 1) {
        return "初中";
      }
      if (param == 2) {
        return "高中";
      }
    },
    type: function(param) {
      let arr = (param + "").split("");
      let str = "";
      if (arr[0] == 1) {
        str += "初";
      } else if (arr[0] == 2) {
        str += "高";
      }
      if (arr[1] == 0) {
        str += "考";
      } else if (arr[1] == 1) {
        str += "一";
      } else if (arr[1] == 2) {
        str += "二";
      } else if (arr[1] == 3) {
        str += "三";
      }
      return str;
    }
  },
  mounted() {
    let query = this.$route.query;
    this.searchForm.group_id = +query.id;
    this.init();
  },
  methods: {
    init() {
      // this.handleGetChapterWordList();
      this.handleGetChapterList();
    },
    selectRow(selection) {
      this.explandata = selection;
      // console.log(this.explandata);
    },
    // 获取释义
    handleGetExplains() {
      if (this.explandata.length != 0) {
        this.windtype = 1;
        this.windtitle = "获取释义";
        this.wordsingleList = {};
        this.showChangeWordDialog = true;
      } else {
        this.$Message.error("请先勾选需要释义的单词");
      }
    },
    //添加章节
    handleAddChapter() {
      if (this.newChapterName != "") {
        let payload = {
          group_id: +this.$route.query.id,
          name: this.newChapterName
        };
        wordbaseApi.addChapter(payload).then(res => {
          if (res.res_code === 1) {
            this.$Message.success("添加成功");
            this.addNewChapterState = false
            this.newChapterName = ''
            this.init()
          } else {
            this.$Message.error("添加失败");
          }
        });
      } else {
        this.$Message.info("请输入章节名称");
        return;
      }
    },
    // 修改章节名称
    handleUpdateChapter(){
      if (this.newChapterName != "") {
        let payload = {
          group_id: +this.$route.query.id,
          chapter_id:this.addWordChapterId,
          name: this.newChapterName
        };
        wordbaseApi.updateChapter(payload).then(res => {
          if (res.res_code === 1) {
            this.$Message.success("添加成功");
            this.updateChapterState = false
            this.newChapterName = ''
            this.init()
          } else {
            this.$Message.error("添加失败");
          }
        });
      } else {
        this.$Message.info("请输入章节名称");
        return;
      }
    },
    // 所有取消
    handleCancel() {
      this.newChapterName = ''
      this.updateChapterState = false
      this.addNewChapterState = false
    },
    // 添加词汇
    handleAdd(chapter_id = -1) {
      this.addWordChapterId = chapter_id;
      this.showAddWordDialog = true;
    },
    // 章节列表
    handleGetChapterList() {
      let payload = {
        group_id: this.searchForm.group_id
      };
      wordbaseApi.chapterList(payload).then(res => {
        if (res.res_code === 1) {
          this.wordbaseInfo = res.data;
          this.wordChapterList = res.data.chapterList;
        }
      });
    },
    // 本章节词汇列表
    showChapterWords(item) {
      if (item == -1) {
        this.currentChapterId = -1;
        return;
      }
      this.currentChapterId = item.id;
      this.total_count = item.word_count;
      this.searchForm = {
        group_id: +this.$route.query.id, // 词库id
        chapter_id: item.id, // 章节id
        isExplains: -1, // 1 已释义 0 未释义
        word: "", //单词
        page_index: 1,
        page_size: 100
      };
      this.handleGetChapterWordList();
    },
    handleGetChapterWordList(param = {}) {
      let payload = Object.assign(this.searchForm, param);
      for (const key in payload) {
        if (payload.hasOwnProperty(key)) {
          const element = payload[key];
          if (element === "" || element < 0) {
            delete payload[key];
          }
        }
      }
      this.wordListLoading = true
      wordbaseApi.chapterWordList(payload).then(res => {
        this.wordListLoading = false
        if (res.res_code === 1) {
          this.wordList = res.data;
          if(this.wordList.length > 0){
            // this.currentChapterId = this.wordList[0].group_chapter_id
          }
        }
      }).catch(e=>{
        this.wordListLoading = false
      });
    },
    pageSizeChange(page_size) {
      this.handleGetChapterWordList({ page_size });
    },
    pageIndexChange(page_index) {
      this.handleGetChapterWordList({ page_index });
    },
    handleReset() {
      this.searchForm = {
        group_id: +this.$route.query.id, // 词库id
        isExplains: -1, // 1 已释义 0 未释义
        word: "", //单词
        page_index: 1,
        page_size: 100
      };
      this.currentChapterId = -1
      this.handleGetChapterWordList();
    },
    // 删除单词
    handleDeleteWord(params) {
      let payload = {
        group_id: this.searchForm.group_id,
        chapter_id:this.currentChapterId,
        word_id: params.word_id
      };
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该单词吗？",
        onOk: res => {
          wordbaseApi.deleteWord(payload).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("删除成功");
              this.handleGetChapterWordList();
            } else {
              this.$Message.error(res.msg);
            }
          });
        }
      });
    },
    // 删除章节 
    handleDeleteChapter(chapter_id){
      let payload = {
        group_id: this.searchForm.group_id,
        chapter_id: chapter_id
      };
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该章节吗？",
        onOk: res => {
          wordbaseApi.deleteChapter(payload).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("删除成功");
              this.handleGetChapterList();
            } else {
              this.$Message.error("删除失败");
            }
          });
        }
      });
    },
    // 改变排序
    handleChangeOrder() {
      if (this.showOrderInput) {
        let payload = {
          params: this.wordList
        };
        wordbaseApi.updateOrderby(payload).then(res => {
          if (res.res_code === 1) {
            this.$Message.success("修改成功");
            this.showChapterWords(this.currentChapterId)
            this.changeOrderBtn = "修改排序";
          } else {
            this.$Message.error("修改失败");
          }
        });
      }
      this.showOrderInput = !this.showOrderInput;
      this.changeOrderBtn = "确认修改排序";
    },
    //改变章节排序
    handleMove(id,type) {
      wordbaseApi.moveChapter({
        group_id:this.searchForm.group_id,
        chapter_id:id,
        action:type
      }).then(res => {
        console.log(res);
        if (res.res_code == 1) {
          this.handleGetChapterList()
        } else {
          this.$Message.error(res.msg);
        }
      })
    }
  }
};
</script>
