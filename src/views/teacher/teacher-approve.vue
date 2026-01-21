<style lang="less">
.page-content .ivu-tabs-nav .ivu-tabs-tab:hover {
  color: #00a874;
}
.highlight {
  font-style: normal;
  font-weight: bold;
  color: #f00;
}
.avatar-img {
  img {
    width: 94px;
  }
}
.contents {
  .ivu-table-row {
    height: 136px !important;
  }
  .avatar-title {
    height: auto !important;
  }
}
.sloatbtn{
  width: 320px;
  height: 32px;
  border: 1px solid #444;
  border-radius: 5px;
  background: #bbbec4;
  p{
    font-size: 16px;
    color: #444;
    line-height: 32px;
    text-align: center;
  }
}
</style>

<template>
  <div class="page-content contents">
    <Breadcrumb separator=">">
      <BreadcrumbItem>教师管理</BreadcrumbItem>
      <BreadcrumbItem>教资认证</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <Select
            v-model="searchForm.state"
            @on-change="handleApproveList"
            placeholder="请选择审核状态"
            style="min-width: 200px; width: auto;"
          >
            <Option
              v-for="(item, idx) in stateArrSelect"
              :key="idx"
              :value="item.id"
              >{{ item.name }}</Option
            >
          </Select>
          <DatePicker
            :options="dateRangeOptions"
            style="width: 240px;"
            type="datetimerange"
            format="yyyy-MM-dd HH:mm:SS"
            v-model="searchForm.create_time"
            placeholder="请选择上传时间"
            @on-ok="search"
            @on-clear="timeRangeClear"
          ></DatePicker>
          <Button
            type="primary"
            style="margin: 1px 0 0 10px;"
            class="btn_search"
            icon="ios-search"
            @click="search"
            >查询</Button
          >
          <Button
            type="primary"
            style="margin: 1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleReset"
            >重置</Button
          >
        </div>
        <div class="actions" style="flex: 0 0 100px;"></div>
      </div>

      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总用户&nbsp;（
          <span>{{ total_count }}</span
          >&nbsp;）&nbsp;个
        </p>
        <Table
          :loading="teacherListLoading"
          :columns="teacherListDef"
          :data="teacherList"
        ></Table>
        <div class="bottom-bar">
          <Page
            show-sizer
            show-total
            :current="searchForm.page_index + 1"
            :total="total_count"
            :page-size="searchForm.page_size"
            @on-page-size-change="pageSizeChange"
            @on-change="pageIndexChange"
          ></Page>
        </div>
      </div>
    </Card>
    <!-- 修改详情模态框 -->
    <Modal
      v-model="showTeacherDetailModal"
      class="common-dialog add-user-dialog"
      title="教师资格证审核"
    >
      <img
        style="margin: 0 auto; max-width: 770px; display: block;"
        :src="currentTeacher.file_url"
        alt=""
      />
      <div v-if="this.currentTeacher.state == 0" class="slotfoot" slot="footer">
        <Button type="error" size="large" @click="ChangeTeacher(-1)" long
          >不通过</Button
        >
        <Button
          type="primary"
          size="large"
          long
          :loading="btnDisabled"
          @click="ChangeTeacher(1)"
          >通过</Button
        >
      </div>
      <div class="slotfoot" style="margin-top:16px" v-else>
        <div v-show="this.currentTeacher.state == 1" class="sloatbtn">
          <p>已通过</p>
        </div>
        <div v-show="this.currentTeacher.state == -1" class="sloatbtn">
          <p>未通过</p>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script>
var moment = require("moment");
import * as teacherList from "@/api/teacher.js";
import util from "@/libs/city.js";
export default {
  name: "ModuleManage",
  data() {
    return {
      showbtn:0,
      stateArrSelect: [
        {
          id: 0,
          name: "待审核",
        },
        {
          id: 1,
          name: "审核通过",
        },
        {
          id: -1,
          name: "审核未通过",
        },
      ],
      teacherListDef: [
        {
          title: "ID",
          key: "id",
          align: "center",
          width: 100,
        },
        {
          title: "教资缩略图",
          key: "file_url",
          align: "left",
          width: 1050,
          render: (h, params) => {
            return h(
              "div",
              {
                attrs: {
                  class: "avatar-title",
                },
              },
              [
                h("Avatar", {
                  attrs: {
                    class: "avatar-img",
                  },
                  props: {
                    src: params.row.file_url,
                  },
                }),
              ]
            );
          },
        },
        {
          title: "上传时间",
          key: "update_time",
          align: "center",
          width: 250,
        },
        {
          title: "状态",
          key: "state",
          align: "center",
          width: 150,
          render: (h, params) => {
            let str = "";
            if (params.row.state == 0) {
              return h("span", "未审核");
            } else if (params.row.state == -1) {
              return h(
                "span",
                {
                  style: {
                    color: "red",
                  },
                },
                "未通过"
              );
            } else {
              return h(
                "span",
                {
                  style: {
                    color: "green",
                  },
                },
                "已通过"
              );
            }
          },
        },
        {
          title: "操作",
          key: "action",
          align: "left",
          fixed: "right",
          width: 150,
          render: (h, params) => {
            if (params.row.state == 1) {
              return h("div", [
                h(
                  "Button",
                  {
                    props: {
                      type: "text",
                      size: "small",
                    },
                    style: {
                      color: "#1975E0",
                      padding: "0px",
                      marginRight: "15px",
                    },
                    on: {
                      click: () => {
                        this.handleSelectCurrentOrder(params.row);
                      },
                    },
                  },
                  "查看并审核"
                ),
              ]);
            } else {
              return h("div", [
                h(
                  "Button",
                  {
                    props: {
                      type: "text",
                      size: "small",
                    },
                    style: {
                      color: "#1975E0",
                      padding: "0px",
                      marginRight: "15px",
                    },
                    on: {
                      click: () => {
                        this.handleSelectCurrentOrder(params.row);
                      },
                    },
                  },
                  "查看并审核"
                ),
                h(
                  "Button",
                  {
                    props: {
                      type: "text",
                      size: "small",
                    },
                    style: {
                      color: "#1975E0",
                      padding: "0px",
                      marginRight: "15px",
                    },
                    on: {
                      click: () => {
                        this.handleStateDel(params.row.id);
                      },
                    },
                  },
                  "删除"
                ),
              ]);
            }
          },
        },
      ],
      teacherListLoading: false,
      total_count: 0,
      teacherList: [],
      searchForm: {
        state: "",
        create_time: "",
        page_size: 10,
        page_index: 0,
      },
      showTeacherDetailModal: false,
      currentTeacher: {
        name: "",
        phone: "",
        city_name: "",
        school_name: "",
        class_name: "",
      },
      btnDisabled: false,
      dateRangeOptions: {
        shortcuts: [
          {
            text: "一周",
            value() {
              let start = new Date();
              let end = new Date();
              let tTimes =
                (start.getHours() * 3600 +
                  start.getMinutes() * 60 +
                  start.getSeconds()) *
                1000;
              start.setTime(start.getTime() - 3600 * 24 * 7 * 1000 - tTimes);
              return [start, end];
            },
          },
          {
            text: "上个月",
            value() {
              let now = new Date();
              let lastMon = now.getMonth();
              let curMon = lastMon + 1;
              if (lastMon < 10) {
                lastMon = "0" + lastMon;
              } else {
                lastMon += "";
              }
              if (curMon < 10) {
                curMon = "0" + curMon;
              } else {
                curMon += "";
              }
              let start = new Date(
                `${now.getFullYear()}-${lastMon}-01 00:00:00`
              );
              let end = new Date(`${now.getFullYear()}-${curMon}-01 00:00:00`);
              end.setTime(end.getTime() - 1000);
              return [start, end];
            },
          },
          {
            text: "本月",
            value() {
              let now = new Date();
              let curMon = now.getMonth() + 1;
              if (curMon < 10) {
                curMon = "0" + curMon;
              } else {
                curMon += "";
              }
              let start = new Date(
                `${now.getFullYear()}-${curMon}-01 00:00:00`
              );
              let end = new Date();
              return [start, end];
            },
          },
        ],
      },
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleApproveList();
    },
    handleApproveList(payload = {}) {
      this.teacherListLoading = true;
      this.searchForm.create_time = this.searchForm.create_time
        ? this.searchForm.create_time[0]
        : "";
      teacherList
        .examineList(Object.assign(this.searchForm, payload))
        .then((res) => {
          this.teacherListLoading = false;
          this.total_count = res.data.count;
          this.teacherList = res.data.list;
          if (
            this.total_count != 0 &&
            this.searchForm.page_index > 1 &&
            this.moduleList
          ) {
            this.searchForm.page_index -= 1;
            this.handleApproveList();
          }
        });
    },
    search() {
      this.searchForm.page_index = 0;
      this.handleApproveList();
    },
    handleReset() {
      (this.searchForm.state = ""), (this.searchForm.create_time = "");
      this.handleApproveList();
    },
    pageSizeChange(pageSize) {
      this.searchForm.page_size = pageSize;
      this.handleApproveList();
    },
    pageIndexChange(pageIndex) {
      // console.log(pageIndex)
      this.searchForm.page_index = pageIndex;
      this.handleApproveList();
    },
    handleGetDate(date) {
      this.searchForm.create_time = date;
      this.search();
    },
    timeRangeClear() {},
    // 打开弹窗
    handleSelectCurrentOrder(payload) {
      this.currentTeacher = payload;
      console.log(this.currentTeacher);
      this.showTeacherDetailModal = true;
    },
    handleStateDel(id) {
      this.$Modal.confirm({
        title: "警告",
        content: "确定要删除吗？此操作不可撤销",
        onOk: () => {
          teacherList
            .examineDel({
              id: id,
            })
            .then((res) => {
              if (res.res_code == 1) {
                this.$Message.info("删除成功");
                this.handleApproveList();
              } else {
                this.$Message.error(res.msg);
              }
            });
        },
      });
    },
    ChangeTeacher(state) {
      this.btnDisabled = true;
      this.currentTeacher.state = parseInt(state);
      teacherList.examineAudit(this.currentTeacher).then((res) => {
        if (res.res_code == 1) {
          this.$Message.info("状态修改成功");
          this.btnDisabled = false;
          this.showTeacherDetailModal = false;
          this.handleApproveList();
        } else {
          this.$Message.error(res.msg);
          this.btnDisabled = false;
          this.showTeacherDetailModal = false;
        }
      });
    },
  },
};
</script>
