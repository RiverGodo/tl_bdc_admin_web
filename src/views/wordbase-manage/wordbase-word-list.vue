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
            @on-change="handleGetWordList"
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
              @click="handleGetWordList"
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
          <Button type="ghost" @click="handleAdd(1)">获取释义</Button>
          <Button type="primary" icon="plus" @click="handleAdd(2)">添加词汇</Button>
        </div>
      </div>
      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总词汇&nbsp;（
          <span>{{total_count}}</span>&nbsp;）&nbsp;个，
          未释义&nbsp;（
          <span
            style="color:orange"
          >{{wordbaseInfo.no_explains_count}}</span>&nbsp;）&nbsp;个
        </p>
        <Table
          width="100%"
          @on-select="selectRow"
          @on-select-all="selectRow"
          :loading="wordListLoading"
          :columns="wordListDef"
          :data="wordList"
        ></Table>
        <div class="bottom-bar">
          <Button type="primary" @click="handleChangeOrder">{{changeOrderBtn}}</Button>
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
    <audio ref="myAudio" style="display:none" :src="currrentSoundUrl"></audio>
    <change-word-modal
      :explandata="explandata"
      :title="windtitle"
      :type="windtype"
      :is-show="showChangeWordDialog"
      @refreshList="handleGetWordList"
      :wordinfo="wordsingleList"
      @closeModal="showChangeWordDialog=false"
    ></change-word-modal>
    <add-word-modal
      :type="1"
      :addData="[wordbaseInfo.group_type,wordbaseInfo.type,wordbaseInfo.price,wordbaseInfo.group_name]"
      :is-show="showAddWordDialog"
      @closeAdd="showAddWordDialog=false;handleGetWordList()"
    ></add-word-modal>
  </div>
</template>

<script>
import * as wordbaseApi from "@/api/wordbase.js";
import ChangeWordModal from "../modal-components/change-word";
import AddWordModal from "../modal-components/add-word";
import { mapState } from "vuex";
export default {
  name: "wordbaseWordList",
  components: {
    ChangeWordModal,
    AddWordModal
  },
  data() {
    return {
      // addData:[],
      windtitle: "",
      showChangeWordDialog: false,
      showAddWordDialog: false,
      explandata: [],
      wordsingleList: {},
      windtype: 1,
      searchForm: {
        group_id: 0, // 词库id
        isExplains: -1, // 1 已释义 0 未释义
        word: "", //单词
        page_index: 1,
        page_size: 20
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
          render: (h, param) => {
            let us_phonetic;
            if (param.row.us_phonetic) {
              us_phonetic = `[${param.row.us_phonetic}]`;
            } else {
              us_phonetic = `暂无`;
            }
            return h("span", {}, us_phonetic);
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
                  this.currrentSoundUrl = params.row.us_sound;
                  setTimeout(() => {
                    this.$refs.myAudio.play();
                  }, 300);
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
          render: (h, params) => {
            let str = params.row.explains;
            if (str.length > 40) {
              str = str.substring(0, 40) + "...";
            }
            return h(
              "div",
              {
                style: {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                }
              },
              str
            );
          }
        },
        {
          title: "操作",
          key: "action",
          align: "left",
          fixed: "right",
          width: 150,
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
                      // alert("未完成");
                      this.windtype = 2;
                      this.windtitle = "查看单词详情";
                      this.wordsingleList = params.row;
                      this.showChangeWordDialog = true;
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
      currrentSoundUrl: "222",
      currentSoundId: 0,
      showOrderInput: false,
      changeOrderBtn: "修改排序"
    };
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
        str += "中";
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
    // this.addData = [this.wordbaseInfo.group_type,this.wordbaseInfo.type,this.wordbaseInfo.price]
    // console.log(this.addData);
  },
  methods: {
    init() {
      this.handleGetWordList();
    },
    selectRow(selection) {
      this.explandata = selection;
      // console.log(this.explandata);
    },
    handleAdd(type) {
      if (type == 2) {
        this.showAddWordDialog = true;
      } else {
        if (this.explandata.length != 0) {
          this.windtype = 1;
          this.windtitle = "获取释义";
          this.wordsingleList = {};
          this.showChangeWordDialog = true;
        } else {
          this.$Message.error("请先勾选需要释义的单词");
        }
      }
    },
    handleGetWordList(param = {}) {
      let payload = Object.assign(this.searchForm, param);
      for (const key in payload) {
        if (payload.hasOwnProperty(key)) {
          const element = payload[key];
          if (element === "" || element < 0) {
            delete payload[key];
          }
        }
      }
      this.wordListLoading = true;
      wordbaseApi
        .getWordList(payload)
        .then(res => {
          this.wordListLoading = false;
          if (res.res_code === 1) {
            this.wordbaseInfo = res.data;
            this.wordList = res.data.wordList.list;
            this.total_count = res.data.wordList.count;
          }
        })
        .catch(e => {
          this.wordListLoading = false;
        });
    },
    pageSizeChange(page_size) {
      this.handleGetWordList({ page_size });
    },
    pageIndexChange(page_index) {
      this.handleGetWordList({ page_index });
    },
    handleReset() {
      this.searchForm = {
        group_id: +this.$route.query.id, // 词库id
        isExplains: -1, // 1 已释义 0 未释义
        word: "", //单词
        page_index: 1,
        page_size: 20
      };
      this.handleGetWordList();
    },
    handleDeleteWord(params) {
      let payload = {
        group_id: this.searchForm.group_id,
        word_id: params.word_id
      };
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该单词吗？",
        onOk: res => {
          wordbaseApi.deleteWord(payload).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("删除成功");
              this.handleGetWordList();
            } else {
              this.$Message.error("删除失败");
            }
          });
        }
      });
    },
    handleChangeOrder() {
      if (this.showOrderInput) {
        let payload = {
          params: this.wordList
        };
        wordbaseApi.updateOrderby(payload).then(res => {
          if (res.res_code === 1) {
            this.$Message.success("修改成功");
            this.init();
            this.changeOrderBtn = "修改排序";
          } else {
            this.$Message.error("修改失败");
          }
        });
      }
      this.showOrderInput = !this.showOrderInput;
      this.changeOrderBtn = "确认修改排序";
    }
  }
};
</script>