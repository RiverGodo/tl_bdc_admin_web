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
      <BreadcrumbItem>词库管理</BreadcrumbItem>
      <BreadcrumbItem>词汇管理</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <Select
            v-model="searchForm.group_id"
            placeholder="选择词书"
            style="width:120px"
            @on-change="handleGetWordsingleList"
          >
            <Option
              v-for="item in bookSelect"
              :value="item.id"
              :key="item.id"
              >{{ item.group_name }}</Option
            >
          </Select>
          <Select
            v-model="searchForm.isExplains"
            placeholder="选择释义情况"
            style="width:120px"
            @on-change="handleGetWordsingleList"
          >
            <Option
              v-for="item in explanation"
              :value="item.value"
              :key="item.value"
              >{{ item.label }}</Option
            >
          </Select>
          <!-- <Select
            v-model="searchForm.state"
            placeholder="选择状态"
            style="width:120px"
            @on-change="handleGetWordsingleList"
          >
            <Option
              v-for="item in params.state_list"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
          <DatePicker
            placement="bottom-end"
            placeholder="选择创建时间"
            style="width: 120px"
            format="yyyy-MM-dd"
            v-model="searchForm.begin_create_time"
            @on-change="_dataChange"
          ></DatePicker> -->
          <Input
            v-model="searchForm.word"
            placeholder="请输入单词"
            style="width: 120px"
          />
          <div style="display:inline-block">
            <Button
              type="primary"
              style="margin:1px 0 0 10px;"
              class="btn_search"
              icon="ios-search"
              @click="handleGetWordsingleList"
              >查询</Button
            >
            <Button
              type="primary"
              style="margin:1px 0 0 10px;"
              class="btn_search"
              icon="ios-refresh"
              @click="handleReset"
              >重置</Button
            >
          </div>
        </div>
        <div class="actions">
          <Button @click="handleChange('获取释义')">获取释义</Button>
          <Button type="primary" icon="plus" @click="handleAdd()"
            >添加词汇</Button
          >
        </div>
      </div>
      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总词汇&nbsp;（
          <span>{{ total_count }}</span
          >&nbsp;）&nbsp;个，未释义&nbsp;（
          <span style="color:red">{{ no_explains_count }}</span
          >&nbsp;）个
        </p>
        <Table
          width="100%"
          ref="selection"
          @on-select="selectRow"
          @on-select-all="selectRow"
          :loading="wordbaseListLoading"
          :columns="wordbaseListDef"
          :data="wordbaseList"
        ></Table>
        <div class="bottom-bar">
          <Page
            show-sizer
            show-total
            :current="searchForm.page_index"
            :total="total_count"
            :page-size="searchForm.page_size"
            :page-size-opts="[100,150,200]"
            @on-page-size-change="pageSizeChange"
            @on-change="pageIndexChange"
          ></Page>
        </div>
      </div>
    </Card>
    <add-word-modal :type="2" :is-show="showAddWordDialog" @closeAdd="showAddWordDialog=false"></add-word-modal>
    <change-word-modal :explandata="explandata" :title="windtitle" :type="windtype" :is-show="showChangeWordDialog" @refreshList="handleGetWordsingleList" :wordinfo="wordsingleList" @closeModal="showChangeWordDialog=false"></change-word-modal>
  </div>
</template>

<script>
import * as wordsingleApi from "@/api/wordsingle.js";
import ChangeWordModal from '../modal-components/change-word'
import AddWordModal from '../modal-components/add-word'
import { mapGetters } from "vuex";
export default {
  name: "wordsingle",
   components: {
        ChangeWordModal,
        AddWordModal
    },
  data() {
    return {
      windtitle:"",
      showChangeWordDialog:false,
      showAddWordDialog:false,
      windtype:1,
      explanid:"test",
      params: {
        state_list: [
          { value: 0, label: "下架" },
          { value: 1, label: "上架" }
        ]
      },
      bookSelect:[],
      explanation: [
        { value: 1, label: "已释义" },
        { value: 0, label: "未释义" }
      ],
      explandata:[],
      searchForm: {
        group_type: 0, //学段 1 初中  2 高中
        type: 0, //年级  10 中考 11 初一 12  初二 13 初三 20 高考 21 高一 22 高二  23 高三
        state: -2, //状态 -1删除 0无效 1有效
        group_name: "", //名称
        begin_create_time: "", //开始创建时间
        page_index: 1,
        page_size: 100,
        wordbook:"",
        isExplains:"",
        word:""
      },
      total_count: 0,
      no_explains_count: 0,
      wordbaseList: [],
      wordsingleList:{},
      wordbaseListDef: [
        {
          type: "selection",
          width: 60,
          align: "center"
        },
        {
          title: "词汇",
          key: "word",
          align: "center",
          width: 100
        },
        // {
        //   title: "词书封面/名称",
        //   key: "cover_img",
        //   align: "center",
        //   width: 200,
        //   render: (h, params) => {
        //     return h("div", [
        //       h("img", {
        //         attrs: {
        //           src: params.row.cover_img
        //         }
        //       }),
        //       h("span", {}, params.row.group_name)
        //     ]);
        //   }
        // },
        // {
        //   title: "学段",
        //   key: "group_type",
        //   align: "center",
        //   width: 100,
        //   render: (h, params) => {
        //     let group_type = params.row.group_type;
        //     let index = this.schoolStageListSelect.findIndex(
        //       item => item.value === group_type
        //     );
        //     let name = "未知";
        //     if (index) {
        //       name = this.schoolStageListSelect[index].label;
        //     }
        //     return h("span", {}, name);
        //   }
        // },
        // {
        //   title: "年级",
        //   key: "type",
        //   align: "center",
        //   width: 60,
        //   render: (h, params) => {
        //     let type = params.row.type;
        //     let index = this.schoolGradeListSelect.findIndex(
        //       item => item.value === type
        //     );
        //     let name = "未知";
        //     if (index) {
        //       name = this.schoolGradeListSelect[index].label;
        //     }
        //     return h("span", {}, name);
        //   }
        // },
        {
          title: "音标",
          key: "us_phonetic",
          align: "center",
          width: 100,
          render: (h, params) => {
            if (params.row.us_phonetic) {
              return h("span", "[" + params.row.us_phonetic + "]");
            } else {
              return h("span", "暂无");
            }
          }
        },
        // {
        //   title: "状态",
        //   key: "state",
        //   align: "center",
        //   width: 100,
        //   render: (h, params) => {
        //     let type = params.row.state;
        //     let name = "";
        //     if (type === 0) {
        //       name = "下架";
        //     }
        //     if (type === 1) {
        //       name = "上架";
        //     }
        //     return h("span", {}, name);
        //   }
        // },
        {
          title: "发音",
          key: "us_sound",
          align: "center",
          width: 100,
          render: (h, params) => {
            if (params.row.us_sound) {
              return h("Icon", {
                props: {
                  type: "ios-volume-high",
                  size: "30"
                },
                on: {
                  click: () => {
                    // console.log(params);
                    let auto = new Audio();
                    auto.src = params.row.us_sound;
                    auto.play();
                  }
                }
              });
            } else {
              return h("span", "暂无");
            }
          }
        },
        {
          title: "释义",
          key: "explains",
          align: "center",
          minWidth: 200
        },
        {
          title: "操作",
          key: "action",
          align: "left",
          fixed: "right",
          width: 300,
          render: (h, params) => {
            let state = "";
            if (params.row.state === 0) {
              state = "上架";
            }
            if (params.row.state === 1) {
              state = "下架";
            }
            return h("div", [
              // h(
              //   "a",
              //   {
              //     style: {
              //       color: "#1975E0",
              //       padding: "10px",
              //       marginRight: "15px"
              //     },
              //     on: {
              //       click: () => {
              //         this.handleChangeWordbaseState(params.row.id);
              //       }
              //     }
              //   },
              //   state
              // ),
              // h(
              //   "a",
              //   {
              //     style: {
              //       color: "#1975E0",
              //       padding: "10px",
              //       marginRight: "15px"
              //     },
              //     on: {
              //       click: () => {
              //         this.$router.push({
              //           name:'wordbaseWordList',
              //           query:{
              //             id:params.row.id
              //           }
              //         })
              //       }
              //     }
              //   },
              //   "词汇管理"
              // ),
              h(
                "a",
                {
                  style: {
                    color: "#1975E0",
                    padding: "10px",
                    marginRight: "15px"
                  },
                  on: {
                    click: () => {
                      // this.$router.push({
                      //   name: "addWordbase",
                      //   params: {
                      //     params: params.row
                      //   }
                      // });
                      // console.log(params);
                      this.windtype = 2
                      this.windtitle = "查看单词详情"
                      this.wordsingleList = params.row
                      this.showChangeWordDialog = true
                    }
                  }
                },
                "查看/修改"
              ),
              h(
                "a",
                {
                  style: {
                    color: "#1975E0",
                    padding: "10px",
                    marginRight: "15px"
                  },
                  on: {
                    click: () => {
                     this.deleteWord(params.row.word_id)
                    }
                  }
                },
                "删除"
              )
            ]);
          }
        }
      ],
      wordbaseListLoading: false
    };
  },
  computed: {
    ...mapGetters(["schoolStageListSelect", "schoolGradeListSelect"])
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetWordsingleList();
      wordsingleApi.getSearchList().then(res => {
        // console.log(res);
        this.bookSelect = res.data.group_list
      })
    },
    handleAdd() {
      this.showAddWordDialog = true
    },
    selectRow(selection){
      this.explandata = selection
    },
    handleChange(name) {
      if (this.explandata.length != 0) {
        // console.log(this.explandata.length);
        this.windtype = 1
        this.windtitle = name
        this.wordsingleList = {}
        this.showChangeWordDialog = true
        // this.wordexplan = this.explandata
        // wordsingleApi.getExplains({word_list : this.explandata}).then(res =>{
        //   // console.log(res);
        //   if (res.res_code == 1) {
        //     this.explanid = res.data
        //   }else{
        //     this.$Message.error(res.msg);
        //   }
        // })
      }else{
        this.$Message.error("请先勾选需要释义的单词");
      }
    },
    handleDelete(group_id) {
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该词书吗？",
        onOk: res => {
          wordsingleApi.deleteWordbase({ group_id }).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("删除成功");
              this.handleGetWordsingleList();
            } else {
              this.$Message.error("删除失败");
            }
          });
        }
      });
    },
    handleChangeWordbaseState(group_id) {
      wordsingleApi.changeState({ group_id }).then(res => {
        if (res.res_code === 1) {
          this.$Message.success("状态修改成功");
          this.handleGetWordsingleList();
        } else {
          this.$Message.error("状态修改失败");
        }
      });
    },
    handleGetWordsingleList(param = {}) {
      let payload = Object.assign(this.searchForm, param);
      for (const key in payload) {
        if (payload.hasOwnProperty(key)) {
          const element = payload[key];
          if (key == 'isExplains') {
            if (element === "") {
              delete payload[key];
            }
          }else{
            if (!element || element < 0) {
              delete payload[key];
            }
          }
        }
      }
      wordsingleApi.groupList(payload).then(res => {
        if (res.res_code === 1) {
          // console.log(res);
          this.wordbaseList = res.data.wordList.list;
          this.no_explains_count = res.data.no_explains_count;
          this.total_count = res.data.count;
          if (payload.isExplains === 0) {
            this.total_count = res.data.no_explains_count;
            return;
          }
          if (payload.isExplains === 1) {
            this.total_count = res.data.count - res.data.no_explains_count;
            return;
          }
        } else {
          this.$Message.error("获取列表失败");
        }
      });
    },
    pageSizeChange(page_size) {
      this.handleGetWordsingleList({ page_size });
    },
    pageIndexChange(page_index) {
      this.handleGetWordsingleList({ page_index });
    },
    deleteWord(id){
      // console.log(id);
      wordsingleApi.deleteWordSingle({word_id:id}).then(res => {
        if (res.res_code == 1) {
          this.handleGetWordsingleList()
          this.$Message.success(res.msg);
        }else{
          this.$Message.error(res.msg);
        }
      })
    },
    handleReset() {
      this.searchForm = {
         group_type: 0, //学段 1 初中  2 高中
        type: 0, //年级  10 中考 11 初一 12  初二 13 初三 20 高考 21 高一 22 高二  23 高三
        state: -2, //状态 -1删除 0无效 1有效
        group_name: "", //名称
        begin_create_time: "", //开始创建时间
        page_index: 1,
        page_size: 100,
        wordbook:"",
        isExplains:"",
        word:""
      };
      this.handleGetWordsingleList();
    },
    _dataChange(date) {
      this.searchForm.begin_create_time = date;
      this.handleGetWordsingleList();
    }
  }
};
</script>
