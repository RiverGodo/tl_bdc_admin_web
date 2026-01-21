<template>
  <div class="page-content daily-english">
    <Breadcrumb separator=">">
      <BreadcrumbItem>增值管理</BreadcrumbItem>
      <BreadcrumbItem>增值图书列表</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <!-- <Row>
        <Col span="18">
          <Form ref="formInline" :labelWidth="60" inline>
            <FormItem label="图书ID">
              <Input v-model="valueAddedBookListSearchForm.book_id" placeholder="图书ID搜索"></Input>
            </FormItem>
            <FormItem label="图书名称">
              <Input v-model="valueAddedBookListSearchForm.title" placeholder="图书名称搜索"></Input>
            </FormItem>
            <FormItem label>
              <Button class="f-r" type="primary" icon="search" @click="handleSearch">搜索</Button>
              <Button class="f-r m-r" type="warning" icon="refresh" @click="handleReset">重置</Button>
            </FormItem>
          </Form>
        </Col>
        <Col span="6">
          <Button class="f-r" type="primary" icon="plus" @click="handleOpenAddBookModal">添加</Button>
        </Col>
      </Row> -->
      <div class="top-bar" style="padding-bottom:15px">
        <div class="options">
          <span>图书ID:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="valueAddedBookListSearchForm.book_id"
            placeholder="图书ID搜索"
            width="120"
          ></Input>
          <span class="margin-left-10">图书名称:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="valueAddedBookListSearchForm.title"
            placeholder="图书名称搜索"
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
          <Button type="primary" icon="plus" @click="handleOpenAddBookModal()">添加</Button>
        </div>
      </div>
      <Table
        border
        ref="selection"
        :columns="valueAddedBookListTableHeader"
        :data="valueAddedBookList"
      ></Table>
      <div class="m-t needTableFooterHeight">
        <Page class="f-r" :total="valueAddedBookListTotal" @on-change="pageOnChange"></Page>
      </div>
    </Card>
    <add-book-modal ref="addBookModal" @updateValueAddedBookList="handleGetValueAddedBookList"></add-book-modal>
  </div>
</template>

<script>
import Bus from '@/libs/bus.js';
import * as valueAddedApi from "@/api/value-added-manage.js";
import util from "@/libs/util";
import addBookModal from "./modal/add-book-modal";
export default {
  name: "valueAddedBookList",
  data() {
    return {
      valueAddedBookListTableHeader: [
        // {
        //   type: "selection",
        //   width: 60,
        //   align: "center"
        // },
        {
          title: "图书  ID",
          key: "book_id"
        },
        {
          title: "图书名称",
          key: "title"
        },
        {
          title: "年级",
          key: "grade_id"
        },
        {
          title: "图书封面",
          key: "realname",
          render: (h, params) => {
            return h("img", {
              attrs: {
                src: params.row.img_url,
                style: "width: 40px;height: 40px;border-radius: 2px;"
              }
            });
          }
        },
        {
          title: "学科",
          key: "subject_id"
        },
        {
          title: "操作",
          key: "action",
          render: (h, params) => {
            return h("div", [
              h(
                "Button",
                {
                  props: {
                    type: "primary",
                    size: "small"
                  },
                  on: {
                    click: () => {
                      this.$router.push(
                        `/value_added_manage/set_value_added/${params.row.book_id}`
                      );
                    }
                  }
                },
                "查看增值"
              ),
              h(
                "Button",
                {
                  props: {
                    type: "error",
                    size: "small"
                  },
                  style: {
                    marginLeft: "15px"
                  },
                  on: {
                    click: () => {
                      this.handleDeleteValueAddedBook(params.row.id);
                    }
                  }
                },
                "删除"
              )
            ]);
          }
        }
      ],
      valueAddedBookList: [],
      valueAddedBookListTotal: 0,
      valueAddedBookListSearchForm: {
        book_id: "",
        title: "",
        status: 2,
        page_index: 0,
        page_size: 15
      }
    };
  },
  components: {
    addBookModal
  },
  mounted() {
    this.init();
    var that = this;
      Bus.$on('refreshExamList', function () {
        that.search();
      })
  },
  methods: {
    init() {
      this.handleGetValueAddedBookList();
    },
    handleGetValueAddedBookList() {
      this.valueAddedBookListSearchForm = util.deleteNullKeyInObj(
        this.valueAddedBookListSearchForm
      );
      valueAddedApi
        .getValueAddedList(this.valueAddedBookListSearchForm)
        .then(res => {
          this.valueAddedBookList = res.data.rows;
          this.valueAddedBookListTotal = res.data.count;
          this.valueAddedBookList.forEach(v => {
            v.subject_id = this.$store.state.app.subjectListMap[v.subject_id];
            v.grade_id = this.$store.state.app.gradeListMap[v.grade_id];
          });
        });
    },
    handleDeleteValueAddedBook(id) {
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认从增值列表删除该本书吗？",
        onOk: res => {
          valueAddedApi.deleteValueAdded(id, { status: 0 }).then(res => {
            if(res.res_code == 1){
              this.$Message.success("删除成功")
              this.handleGetValueAddedBookList();
            }else{
              this.$Message.error("删除失败")
            }
          });
        }
      });
    },
    handleSearch() {
      this.valueAddedBookListSearchForm.page_index = 0;
      this.handleGetValueAddedBookList();
    },
    handleReset(){
      this.valueAddedBookListSearchForm.page_index = 0;
      this.valueAddedBookListSearchForm.book_id = ""
      this.valueAddedBookListSearchForm.title = ""
      this.handleGetValueAddedBookList();
    },
    pageOnChange(page) {
      this.valueAddedBookListSearchForm.page_index = page - 1;
      this.handleGetValueAddedBookList();
    },
    handleOpenAddBookModal() {
      this.$refs.addBookModal.showAddBookModal = true;
    }
  }
};
</script>

<style>
</style>