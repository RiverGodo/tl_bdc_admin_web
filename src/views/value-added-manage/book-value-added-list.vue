<template>
  <div class="page-content daily-english">
    <Breadcrumb separator=">">
      <BreadcrumbItem>增值管理</BreadcrumbItem>
      <BreadcrumbItem>增值图书列表</BreadcrumbItem>
      <BreadcrumbItem>单本增值设置</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <!-- <Row>
        <Col span="18">
          <Form ref="formInline" :labelWidth="80" inline>
            <FormItem label="增值类型">
              <Select v-model="valueAddedListSearchForm.type" style="width:200px">
                <Option
                  v-for="item in typeList"
                  :value="item.value"
                  :key="item.value"
                >{{ item.label }}</Option>
              </Select>
            </FormItem>
            <FormItem>
              <Button class="f-r" type="primary" icon="search" @click="handleSearch">搜索</Button>
              <Button class="f-r m-r" type="warning" icon="refresh" @click="handleReset">重置</Button>
            </FormItem>
          </Form>
        </Col>
        <Col span="6">
          <Button class="f-r" type="primary" icon="plus" @click="handleAdd">添加</Button>
        </Col>
      </Row> -->
      <div class="top-bar" style="padding-bottom:15px">
        <div class="options">
          <span class="margin-left-10">增值类型:</span>
          <Select v-model="valueAddedListSearchForm.type" style="width:200px">
                <Option
                  v-for="item in typeList"
                  :value="item.value"
                  :key="item.value"
                >{{ item.label }}</Option>
              </Select>
          <!-- <span class="margin-left-10">图书名称:</span>
          <Input
            type="text"
            class="margin-left-10"
            style="width: 120px;display:inline-table"
            v-model="valueAddedListSearchForm.name"
            placeholder="图书名称搜索"
            width="120px"
          ></Input> -->
          
         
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
          <Button type="primary" icon="plus" @click="handleAdd()">添加</Button>
        </div>
      </div>
      <Table border ref="selection" :columns="valueAddedListTableHeader" :data="valueAddedList"></Table>
      <div class="m-t needTableFooterHeight">
        <Page class="f-r" :total="valueAddedListTotal" @on-change="pageOnChange"></Page>
      </div>
      <add-value-added ref="addValueAddedModal" @updateValueAddedList="handleGetValueAddedList"></add-value-added>
    </Card>
  </div>
</template>

<script>
import * as valueAddedApi from "@/api/value-added-manage.js";
import util from "@/libs/util";
import addValueAdded from "./modal/add-value-modal";
export default {
  name: "showBookValueAdded",
  data() {
    return {
      valueAddedListTableHeader: [
        {
          type: "selection",
          width: 60,
          align: "center"
        },
        {
          title: "增值对象ID",
          key: "object_id"
        },
        {
          title: "增值对象类型",
          key: "typeCname"
        },
        {
          title: "增值对象名称",
          key: "name"
        },
        {
          title: "操作",
          key: "action",
          width: 80,
          render: (h, params) => {
            return h(
              "Button",
              {
                props: {
                  type: "error",
                  size: "small"
                },
                on: {
                  click: () => {
                    this.handleDeleteBookValueAdded(params.row);
                  }
                }
              },
              "删除"
            );
          }
        }
      ],
      typeList: [
        {
          value: 1,
          label: "专栏"
        },
        {
          value: 2,
          label: "文章"
        },
        {
          value: 3,
          label: "测评"
        },
        // {
        //   value: 4,
        //   label: "方案"
        // }
      ],
      typeListMap: {
        1: "专栏",
        2: "文章",
        3: "测评",
        4: "小程序",
      },
      valueAddedList: [],
      valueAddedListTotal: 0,
      valueAddedListSearchForm: {
        type: "",
        book_id: this.$route.params.bookId
      }
    };
  },
  components: {
    addValueAdded
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetValueAddedList();
    },
    handleSearch() {
      this.handleGetValueAddedList();
    },
    handleReset() {
      this.valueAddedListSearchForm = util.clearObj(
        this.valueAddedListSearchForm
      );
      this.valueAddedListSearchForm.book_id =  this.$route.params.bookId
      this.handleGetValueAddedList();
    },
    handleAdd() {
      this.$refs.addValueAddedModal.showAddValueAddedBookModal = true;
    },
    handleGetValueAddedList() {
      this.valueAddedListSearchForm = util.deleteNullKeyInObj(
        this.valueAddedListSearchForm
      );
      valueAddedApi
        .getValueAddedList(this.valueAddedListSearchForm)
        .then(res => {
          this.valueAddedList = res.data.rows;
          this.valueAddedList.forEach(v => {
            v.typeCname = this.typeListMap[v.type];
          });
          this.valueAddedListTotal = res.data.count;
        });
    },
    openBindValueAddedModal() {
      // valueAddedApi.bindValueAdded().then()
    },
    handleDeleteBookValueAdded(param) {
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认删除该增值吗？",
        onOk: res => {
          valueAddedApi.deleteValueAdded(param.id, { status: 0 }).then(res => {
            this.handleGetValueAddedList();
          });
        }
      });
    },
    pageOnChange(page) {
      this.valueAddedListSearchForm.page_index = page - 1;
      this.handleGetValueAddedList();
    }
  }
};
</script>

<style>
</style>