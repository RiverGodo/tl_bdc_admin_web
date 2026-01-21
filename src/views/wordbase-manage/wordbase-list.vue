<style lang="less">
.page-content .ivu-tabs-nav .ivu-tabs-tab:hover {
  color: #00a874;
}
.highlight {
  font-style: normal;
  font-weight: bold;
  color: #f00;
}
.ivu-modal-body {
  /deep/.ivu-icon-help-circled:before{
    content: "\F35B";
  }
  .ivu-modal-confirm-body-icon-confirm{
    color: red;
  }
}
</style>
<template>
  <div class="page-content">
    <Breadcrumb separator=">">
      <BreadcrumbItem>词库管理</BreadcrumbItem>
      <BreadcrumbItem>词书列表</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <Select
            v-model="searchForm.group_type"
            placeholder="选择学段"
            style="width:120px"
            @on-change="handleGetWordbaseList"
          >
            <Option
              v-for="item in schoolStageListSelect"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
          <Select
            v-model="searchForm.type"
            placeholder="选择年级"
            style="width:120px"
            @on-change="handleGetWordbaseList"
          >
            <Option
              v-for="item in schoolGradeListSelect"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
          <Select
            v-model="searchForm.state"
            placeholder="选择状态"
            style="width:120px"
            @on-change="handleGetWordbaseList"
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
            type="daterange"
            style="width: 120px"
            format="yyyy-MM-dd"
            v-model="searchForm.timeRange"
            @on-change="_dataChange"
          ></DatePicker>
          <Input v-model="searchForm.group_name" placeholder="请输入词库名称" style="width: 120px"></Input>
          <div style="display:inline-block">
            <Button
              type="primary"
              style="margin:1px 0 0 10px;"
              class="btn_search"
              icon="ios-search"
              @click="handleSearch"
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
          <Button type="primary" icon="plus" @click="handleAdd()">添加词书</Button>
        </div>
      </div>
      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总词书&nbsp;（
          <span>{{total_count}}</span>&nbsp;）&nbsp;本
        </p>
        <Table
          width="100%"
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
            @on-page-size-change="pageSizeChange"
            @on-change="pageIndexChange"
          ></Page>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
import * as wordbaseApi from "@/api/wordbase.js";
import { mapGetters } from "vuex";
import moment from "moment"
export default {
  name: "wordbaseList",
  data() {
    return {
      params: {
        state_list: [
          { value: 0, label: "下架" },
          { value: 1, label: "上架" }
        ]
      },
      searchForm: {
        group_type: -1, //学段 1 初中  2 高中
        type: -1, //年级  10 中考 11 初一 12  初二 13 初三 20 高考 21 高一 22 高二  23 高三
        state: -2, //状态 -1删除 0无效 1有效
        group_name: "", //名称
        timeRange:[],//时间区间
        begin_create_time: "", //开始创建时间
        end_create_time:'',
        page_index: 1,
        page_size: 10
      },
      total_count: 0,
      wordbaseList: [],
      wordbaseListDef: [
        {
          title: "词书ID",
          key: "id",
          align: "center",
          width: 150
        },
        {
          title: "词书封面/名称",
          key: "cover_img",
          align: "left",
          minWidth: 450,
          className:'test-name',
          render: (h, params) => {
            return h(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center"
                }
              },
              [
                h("img", {
                  attrs: {
                    src: params.row.cover_img ? params.row.cover_img : "http://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/gaozhongcihuimoren.png",
                    width: 51,
                    height:63
                  },
                  style: {
                    // display: params.row.cover_img ? "block" : "none"
                    margin: "0 10px"
                  }
                }),
                h("span", {}, params.row.group_name)
              ]
            );
          }
        },
        {
          title: "学段",
          key: "group_type",
          align: "center",
          width: 100,
          render: (h, params) => {
            let group_type = params.row.group_type;
            let index = this.schoolStageListSelect.findIndex(
              item => item.value === group_type
            );
            let name = "未知";
            if (index) {
              name = this.schoolStageListSelect[index].label;
            }
            return h("span", {}, name);
          }
        },
        {
          title: "年级",
          key: "type",
          align: "center",
          width: 100,
          render: (h, params) => {
            let type = params.row.type;
            let index = this.schoolGradeListSelect.findIndex(
              item => item.value === type
            );
            let name = "未知";
            if (index) {
              name = this.schoolGradeListSelect[index].label;
            }
            return h("span", {}, name);
          }
        },
        {
          title: "价格",
          key: "price",
          align: "center",
          width: 100
        },
        {
          title: "状态",
          key: "state",
          align: "center",
          width: 100,
          render: (h, params) => {
            let type = params.row.state;
            let name = "";
            if (type === 0) {
              name = "下架";
            }
            if (type === 1) {
              name = "上架";
            }
            return h("span", {}, name);
          }
        },
        {
          title: "订阅人数",
          key: "sub_count",
          align: "center",
          width: 100
        },
        {
          title: "创建时间",
          key: "create_time",
          align: "center",
          minWidth: 100,
          render: (h, params) => {
            let times = moment(params.row.create_time).format('YYYY-MM-DD HH:mm')
            return h("span",{},times)
          }
        },
        {
          title: "操作",
          key: "action",
          align: "center",
          fixed: "right",
          width: 400,
          render: (h, params) => {
            let state = "";
            if (params.row.state === 0) {
              state = "上架";
            }
            if (params.row.state === 1) {
              state = "下架";
            }
            return h("div", [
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
                      this.handleChangeWordbaseState(params.row);
                    }
                  }
                },
                state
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
                      let name;
                      if (params.row.mode === 1) {
                        name = "wordbaseWordList";
                      } else if (params.row.mode === 2) {
                        name = "wordbaseChapterWordList";
                      } else {
                        console.error("没有对应类型词书");
                        return;
                      }
                      this.$router.push({
                        name: name,
                        query: {
                          id: params.row.id
                        }
                      });
                    }
                  }
                },
                "词汇管理"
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
                      this.$router.push({
                        name: "updateWordbase",
                        params: {
                          params: params.row
                        }
                      });
                    }
                  }
                },
                "修改词库"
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
                      this.handleDelete(params.row.id);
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
      this.handleGetWordbaseList();
    },
    handleSearch() {
      // this.searchForm.page_index = 1
      this.pageIndexChange(1)
      this.handleGetWordbaseList()
    },
    handleAdd() {
      this.$router.push({
        name: "addWordbase"
      });
    },
    handleDelete(group_id) {
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该词书吗？",
        onOk: res => {
          wordbaseApi.deleteWordbase({ group_id }).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("删除成功");
              this.handleGetWordbaseList();
            } else {
              this.$Message.error(res.msg);
            }
          });
        }
      });
    },
    async handleChangeWordbaseState(row) {
      // 检测词库是否含有单词 -1  和检查是否有未释义单词 -2
      let result = await this.handleCheckWordbase(row.id)
      let str = row.state === 1 ? "下架" : "上架";
      let str_pre = ``
      if(result === -1){
        str_pre = `该词书内无单词，`
      }else if (result === -2) {
        str_pre = `该词书内含有未释义单词，`
      }
      
      
      let cb = {
        title: "提示信息",
        content: `${str_pre}确认${str}该词书吗？`,
        onOk: res => {
          wordbaseApi.changeState({ group_id: row.id }).then(res => {
            if (res.res_code === 1) {
              this.$Message.success("状态修改成功");
              this.handleGetWordbaseList();
            } else {
              this.$Message.error("该词组已被用户加入到计划, 无法下架");
            }
          });
        }
      }
      if(result === -1 || result === -2){
        setTimeout(() => {
          document.getElementsByClassName("ivu-modal-confirm-body-icon-confirm")[0].style.color = "red"
        }, 100);
        this.$Modal.confirm(cb);
      }else if (result === 1) {
        setTimeout(() => {
          document.getElementsByClassName("ivu-modal-confirm-body-icon-confirm")[0].style.color = "#f90"
        }, 100);
        this.$Modal.confirm(cb);
      }
      
    },
    handleCheckWordbase(group_id){
      let payload = {
        group_id:+group_id
      }
      return wordbaseApi.check(payload).then(res=>{
        return res.res_code
      })
    },
    handleGetWordbaseList(param = {}) {
      // console.log(this.searchForm);
      let payload = Object.assign(this.searchForm, param);
      for (const key in payload) {
        if (payload.hasOwnProperty(key)) {
          const element = payload[key];
          if (element === "" || element < 0) {
            delete payload[key];
          }
        }
      }
      if(sessionStorage.getItem("wordbook_page")){
        this.searchForm.page_index = +sessionStorage.getItem("wordbook_page")
      }
      
      // payload.page_index = 1
      this.wordbaseListLoading = true;
      wordbaseApi
        .groupList(payload)
        .then(res => {
          this.wordbaseListLoading = false;
          if (res.res_code === 1) {
            this.wordbaseList = res.data.groupList;
            this.total_count = res.data.count;
          } else {
            this.$Message.error("获取列表失败");
          }
        })
        .catch(e => {
          this.wordbaseListLoading = false;
        });
    },
    pageSizeChange(page_size) {
      this.handleGetWordbaseList({ page_size });
    },
    pageIndexChange(page_index) {
      // console.log(page_index)
      sessionStorage.setItem("wordbook_page",page_index)
      this.handleGetWordbaseList({ page_index });
    },
    handleReset() {
      this.searchForm = {
        group_type: -1, //学段 1 初中  2 高中
        type: -1, //年级  10 中考 11 初一 12  初二 13 初三 20 高考 21 高一 22 高二  23 高三
        state: -2, //状态 -1删除 0无效 1有效
        group_name: "", //名称
        timeRange:[],
        begin_create_time: "", //开始创建时间
        end_create_time:'',
        page_index: 1,
        page_size: 10
      };
      this.handleGetWordbaseList();
    },
    _dataChange(date) {
      this.searchForm.begin_create_time = date[0];
      this.searchForm.end_create_time = date[1];
      this.handleGetWordbaseList();
    }
  }
};
</script>