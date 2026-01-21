<template>
  <div class="page-content daily-english">
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <span class="margin-left-10">名称：</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="searchForm.name"
            placeholder="名称"
            width="120"
          ></Input>
          <span class="margin-left-10">创建人姓名：</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="searchForm.realname"
            placeholder="创建人姓名"
            width="120px"
          ></Input>
          <span class="margin-left-10">地址：</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="searchForm.url"
            placeholder="地址"
            width="120px"
          ></Input>
          
          <Button type="primary" class="btn_search" icon="ios-search" @click="handleSearch()">查询</Button>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleReset"
          >重置</Button>
        </div>
        <div class="actions">
          <Button type="primary" @click="add()">添加素材</Button>
        </div>
      </div>
    </Card>
    <!-- <Header class="top-bar">
      <Row>
        <Col span="18">
          <Form ref="formInline" :label-width="80" inline>
            <FormItem prop="user" label="名称">
              <Input type="text" v-model="searchForm.name" placeholder="名称"></Input>
            </FormItem>
            <FormItem prop="user" label="创建人姓名">
              <Input type="text" v-model="searchForm.realname" placeholder="创建人姓名"></Input>
            </FormItem>
            <FormItem prop="user" label="url">
              <Input type="text" v-model="searchForm.url" placeholder="地址"></Input>
            </FormItem>
            <FormItem prop="user" label>
              <div class="options">
                <div class="actions">
                <Button class="btn_search" @click="handleReset()">重置</Button>
                <Button class="btn_search"  @click="handleSearch()">搜索</Button>
              </div>
              </div>
            </FormItem>
          </Form>
        </Col>
        <Col span="6">
          <Form ref="formInline" :label-width="80" inline v-if="scenes=='sourceManage'">
            <FormItem prop="user" label>
              <Button style="float:right" type="info" @click="add">添加素材</Button>
            </FormItem>
          </Form>
        </Col>
      </Row>
    </Header>-->
    <Table border :columns="sourceListHeader" :data="sourceList"></Table>
    <div style="text-align:right">
      <Page :total="total" current.sync="current" :page-size="20" @on-change="getList"></Page>
    </div>
  </div>
</template>

<script>
import {
  getResoureList,
  updateResoure,
  deleteResoureList,
  addResoureList
} from "@/api/daily-english/sourcelist.js";
export default {
  name: "sourceList",
  props: {
    scenes: {}
  },
  data() {
    return {
      sourceListHeader: [
        {
          title: "资源类型",
          key: "content_type"
        },
        {
          title: "名称",
          key: "name"
        },
        {
          title: "url",
          key: "url"
        },
        {
          title: "创建人姓名",
          key: "realname",
          width: 120
        }
      ],
      sourceList: [],
      total: 0,
      searchForm: {
        name: "",
        url: "",
        content: "",
        realname: ""
      },
      currentPage: 1
    };
  },
  mounted() {
    if (this.scenes == "sourceManage") {
      this.sourceListHeader.push({
        title: "Action",
        width: 150,
        align: "center",
        render: (h, params) => {
          return h("div", [
            h(
              "Button",
              {
                props: {
                  type: "primary",
                  size: "small"
                },
                style: {
                  marginRight: "5px"
                },
                on: {
                  click: () => {
                    this.edit(params);
                  }
                }
              },
              "编辑"
            ),
            h(
              "Button",
              {
                props: {
                  type: "error",
                  size: "small"
                },
                on: {
                  click: () => {
                    this.remove(params);
                  }
                }
              },
              "删除"
            )
          ]);
        }
      });
    } else if (this.scenes == "bindResource") {
      this.sourceListHeader.push({
        title: "Action",
        width: 150,
        align: "center",
        render: (h, params) => {
          return h("div", [
            h(
              "Button",
              {
                props: {
                  type: "primary",
                  size: "small"
                },
                style: {
                  marginRight: "5px"
                },
                on: {
                  click: () => {
                    this.bind(params);
                  }
                }
              },
              "绑定"
            )
          ]);
        }
      });
    }
    getResoureList({ page_size: 20 }).then(res => {
      this.total = res.data.count;
      this.sourceList = res.data.rows;
    });
  },
  methods: {
    handleSearch(page) {
      if (page) {
        this.getList(page);
      } else {
        this.getList(1);
      }
    },
    handleReset() {
      Object.keys(this.searchForm).forEach(v => {
        this.searchForm[v] = "";
      });
      this.getList(1);
    },
    getList(page) {
      // 遍历搜索对象
      this.currentPage = page;
      let searchObj = {};
      searchObj.page_index = Number(page - 1);
      searchObj.page_size = 20;
      Object.keys(this.searchForm).forEach(v => {
        if (this.searchForm[v]) {
          searchObj[v] = this.searchForm[v];
        }
      });
      getResoureList(searchObj).then(res => {
        this.total = res.data.count;
        this.sourceList = res.data.rows;
      });
    },
    edit(argv) {
      this.$emit("edit", [argv, this.currentPage]);
    },
    bind(argv) {
      this.$emit("bind", [argv, this.currentPage]);
    },
    remove(argv) {
      this.$emit("remove", [argv, this.currentPage]);
    },
    ok() {
      let param = {};
      Object.keys(this.editForm).forEach(v => {
        if (this.editForm[v]) {
          param[v] = this.editForm[v];
        }
      });
      updateResoure(param).then(res => {
        this.$Message.info(res.msg);
      });
    },
    cancel() {
      this.showDetailState = false;
      this.showAddSourceState = false;
    },
    add() {
      this.$emit("add");
    }
  }
};
</script>

<style>
</style>