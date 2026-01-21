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
      <BreadcrumbItem>教师管理</BreadcrumbItem>
      <BreadcrumbItem>教师列表</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <Input v-model="searchForm.name" placeholder="请输入教师真实姓名" style="width: 150px;" />
          <Input v-model="searchForm.nickname" placeholder="请输入微信昵称" style="width: 150px;" />
          <!-- <Input
            v-model="searchForm.school_name"
            placeholder="请输入学校名称"
            style="width: 150px;"
          />-->
          <!-- <Input
            v-model="searchForm.class_name"
            placeholder="请输入班级名称"
            style="width: 150px;"
          />-->
          <Input v-model="searchForm.phone" placeholder="请输入手机号" style="width: 150px;" />
          <Button
            type="primary"
            style="margin: 1px 0 0 10px;"
            class="btn_search"
            icon="ios-search"
            @click="search"
          >查询</Button>
          <Button
            type="primary"
            style="margin: 1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleReset"
          >重置</Button>
        </div>
        <div class="actions" style="flex: 0 0 100px;"></div>
      </div>

      <div class="list">
        <p class="list-info">
          <Icon type="ios-book"></Icon>总用户&nbsp;（
          <span>{{ total_count }}</span>&nbsp;）&nbsp;个
        </p>
        <Table :loading="teacherListLoading" :columns="teacherListDef" :data="teacherList"></Table>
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
    <Modal v-model="showTeacherDetailModal" class="common-dialog add-user-dialog" title="修改信息">
      <Form ref="techerList" label-position="right" :label-width="80" :model="currentTeacher">
        <FormItem label="教师姓名">
          <Input v-model="currentTeacher.name" style="width: 50%;" placeholder="请输入教师姓名" />
          <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
        </FormItem>
        <!-- <FormItem label="所在地区">
          <div style="display: flex; align-item: center;">
            <Cascader
              style="width: 50%;"
              :data="cityList"
              v-model="selcetCity"
            ></Cascader>
            <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
          </div>
        </FormItem>-->
        <!-- <FormItem label="学校全称">
          <Input
            v-model="currentTeacher.school_name"
            style="width: 50%;"
            placeholder="请输入学校全称"
          />
          <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
        </FormItem>-->
        <!-- <FormItem label="班级全称">
          <Input
            v-model="currentTeacher.class_name"
            style="width: 50%;"
            placeholder="请输入班级全称"
          />
          <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
        </FormItem>-->
        <FormItem label="手机号">
          <Input v-model="currentTeacher.phone" style="width: 50%;" placeholder="请输入手机号" />
          <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
        </FormItem>
      </Form>
      <div class="slotfoot" slot="footer">
        <Button type="ghost" size="large" @click="showTeacherDetailModal = false" long>取消返回</Button>
        <Button type="primary" size="large" long :loading="btnDisabled" @click="ChangeTeacher()">保存</Button>
      </div>
    </Modal>
  </div>
</template>
<script>
var moment = require("moment");
import * as teacherList from "@/api/teacher.js";
export default {
  name: "ModuleManage",
  data() {
    return {
      teacherListDef: [
        {
          title: "教师ID",
          key: "id",
          align: "center",
          width: 100
        },
        {
          title: "用户ID",
          key: "user_id",
          align: "center",
          width: 100
        },
        {
          title: "头像/昵称",
          key: "nickname",
          align: "left",
          width: 250,
          render: (h, params) => {
            let nickname = params.row.nickname;
            return h(
              "div",
              {
                attrs: {
                  class: "avatar-title"
                }
              },
              [
                h("Avatar", {
                  attrs: {
                    class: "img"
                  },
                  props: {
                    src: params.row.avatar_url,
                    size: "small"
                  }
                }),
                h("div", {
                  attrs: {
                    class: "nickname",
                    title: params.row.nickname
                  },
                  domProps: {
                    innerHTML: nickname
                  }
                })
              ]
            );
          }
        },
        {
          title: "真实姓名",
          key: "name",
          align: "center"
          // width: 150,
        },
        {
          title: "手机号",
          key: "phone",
          align: "center"
          // width: 150,
        },
        // {
        //   title: "地区",
        //   key: "city_name",
        //   align: "center",
        //   width: 120,
        // },
        // {
        //   title: "学校",
        //   key: "school_name",
        //   align: "center",
        //   width: 150,
        // },
        {
          title: "班级数",
          key: "class_count",
          align: "center"
          // width: 200,
        },

        // {
        //   title: "班级邀请码",
        //   key: "code",
        //   align: "center",
        //   width: 150,
        // },
        {
          title: "创建时间",
          key: "create_time",
          align: "center"
          // width: 150,
        },
        {
          title: "教师状态",
          key: "state",
          align: "center",
          // width: 150,
          render: (h, params) => {
            let str = "";
            if (params.row.state == 1) {
              return h("span", "正常");
            } else {
              return h(
                "span",
                {
                  style: {
                    color: "red"
                  }
                },
                "已冻结"
              );
            }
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
                      this.handleSelectCurrentOrder(params.row);
                    }
                  }
                },
                "修改信息"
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
                      this.handleChangeState(params.row.id, params.row.state);
                    }
                  }
                },
                "修改状态"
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
                      this.handleGetClassesOfTeacher(params.row);
                    }
                  }
                },
                "查看班级"
              )
            ]);
          }
        }
      ],
      teacherListLoading: false,
      total_count: 0,
      teacherList: [],
      searchForm: {
        nickname: "",
        name: "",
        phone: "",
        school_name: "",
        class_name: "",
        page_size: 10,
        page_index: 0
      },
      showTeacherDetailModal: false,
      currentTeacher: {
        name: "",
        phone: "",
        city_name: "",
        school_name: "",
        class_name: "",
        city_id: []
      },
      btnDisabled: false,
      cityList: [],
      selcetCity: []
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    getCity() {
      teacherList.getCityList().then(res => {
        let level1 = res.data.filter(item => item.r_level == 1);
        let level2 = res.data.filter(item => item.r_level == 2);
        for (let i = 0; i < level1.length; i++) {
          level1[i].children = [];
          level1[i].label = level1[i].name;
          level1[i].value = level1[i].id;
          for (let p = 0; p < level2.length; p++) {
            if (level1[i].id == level2[p].parent_id) {
              level2[p].label = level2[p].name;
              level2[p].value = level2[p].id;
              level1[i].children.push(level2[p]);
            }
          }
        }
        this.cityList = level1;
      });
    },
    init() {
      this.getCity();
      this.handleGetTeacherList();
    },
    handleGetTeacherList(payload = {}) {
      this.teacherListLoading = true;
      teacherList
        .getTeacherList(Object.assign(this.searchForm, payload))
        .then(res => {
          this.teacherListLoading = false;
          this.total_count = res.data.count;
          this.teacherList = this.getPeopseCity(res.data.teacher_list);
          if (
            this.total_count != 0 &&
            this.searchForm.page_index > 1 &&
            this.moduleList
          ) {
            this.searchForm.page_index -= 1;
            this.handleGetTeacherList();
          }
        });
    },
    search() {
      this.searchForm.page_index = 0;
      this.handleGetTeacherList();
    },
    handleReset() {
      this.searchForm.nickname = "";
      this.searchForm.name = "";
      this.searchForm.phone = "";
      this.searchForm.school_name = "";
      this.searchForm.class_name = "";
      this.handleGetTeacherList();
    },
    pageSizeChange(pageSize) {
      this.searchForm.page_size = pageSize;
      this.handleGetTeacherList();
    },
    pageIndexChange(pageIndex) {
      this.searchForm.page_index = pageIndex;
      this.handleGetTeacherList();
    },
    handleGetDate(date) {
      this.searchForm.create_time = date;
      this.search();
    },
    getPeopseCity(data) {
      for (let i = 0; i < data.length; i++) {
        for (let p = 0; p < this.cityList.length; p++) {
          if (data[i].city_id == this.cityList[p].id) {
            data[i].city_name = this.cityList[p].name;
            break;
          }
          for (let k = 0; k < this.cityList[p].children.length; k++) {
            if (data[i].city_id == this.cityList[p].children[k].id) {
              data[i].city_name = this.cityList[p].children[k].name;
              break;
            }
          }
        }
      }
      return data;
    },
    // 打开弹窗
    handleSelectCurrentOrder(payload) {
      this.currentTeacher = payload;
      this.selcetCity = [];
      for (let i = 0; i < this.cityList.length; i++) {
        if (this.cityList[i].id == this.currentTeacher.city_id) {
          this.selcetCity = [this.cityList[i].id];
          break;
        } else {
          for (let p = 0; p < this.cityList[i].children.length; p++) {
            if (
              this.cityList[i].children[p].id == this.currentTeacher.city_id
            ) {
              this.selcetCity = [
                this.cityList[i].id,
                this.cityList[i].children[p].id
              ];
            }
          }
        }
      }
      this.showTeacherDetailModal = true;
    },
    handleChangeState(id, state) {
      teacherList
        .teacherSetState({
          id: id,
          state: parseInt(state == 1 ? 0 : 1)
        })
        .then(res => {
          if (res.res_code == 1) {
            this.$Message.info("状态修改成功");
            this.handleGetTeacherList();
          } else {
            this.$Message.error(res.msg);
          }
        });
    },
    ChangeTeacher() {
      this.btnDisabled = true;
      this.currentTeacher.city_id = this.selcetCity[this.selcetCity.length - 1];
      // console.log(this.currentTeacher.city_id);
      teacherList.teacherUpdate(this.currentTeacher).then(res => {
        if (res.res_code == 1) {
          this.$Message.info("信息修改成功");
          this.btnDisabled = false;
          this.showTeacherDetailModal = false;
          this.handleGetTeacherList();
        } else {
          this.$Message.error(res.msg);
          this.btnDisabled = false;
          this.showTeacherDetailModal = false;
        }
      });
    },
    handleGetClassesOfTeacher(row){
      let teacher_id = row.id
      this.$router.push({
        name:"class_list",
        query:{
          teacher_id
        }
      })
    }
  }
};
</script>
