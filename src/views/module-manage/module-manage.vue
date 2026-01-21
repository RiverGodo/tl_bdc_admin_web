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
      <BreadcrumbItem>首页</BreadcrumbItem>
      <BreadcrumbItem>前端用户管理</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <span>选择类型:</span>
          <Select v-model="searchForm.element_type" style="width:120px">
            <Option v-for="item in typeList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select>
          <span>标题:</span>
          <Input v-model="searchForm.keyword" placeholder="请输入标题" style="width: 120px"></Input>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-search"
            @click="search"
          >查询</Button>
          <Button
            type="primary"
            style="margin:1px 0 0 10px;"
            class="btn_search"
            icon="ios-refresh"
            @click="handleReset"
          >重置</Button>
        </div>
        <div class="actions" style="flex:0 0 100px"></div>
      </div>
      <div class="list">
        <Tabs :animated="false" @on-click="tabChange">
          <TabPane :disabled="moduleListLoading" label="精选"></TabPane>
          <TabPane :disabled="moduleListLoading" label="训练营"></TabPane>
        </Tabs>
         <Table :loading="moduleListLoading" :columns="moduleListDef" :data="moduleList"></Table>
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
var moment = require("moment");
import * as moduleManageApi from "@/api/module-manage.js";
import { mapState, mapGetters } from 'vuex';
export default {
  name: "ModuleManage",
  data() {
    return {
      typeList: [
        {
          label: "全部",
          value: ""
        },
        {
          label: "专栏",
          value: 1
        },
        {
          label: "文章(图文)",
          value: 2
        },
        {
          label: "文章(视频)",
          value: 3
        },
        {
          label: "文章(音频)",
          value: 4
        },
        {
          label: "文章(直播)",
          value: 5
        }
        
      ],
      moduleListDef:[{
          title: "ID",
          key: "module_id",
          align: "center",
          width: 60
        },
        {
          title: "封面/名称",
          key: "name",
          align: "left",
          minWidth: 350,
          render: (h, params) => {
            return h(
              "div",
              {
                attrs: {
                  class: "img-title"
                }
              },
              [
                h("img", {
                  attrs: {
                    class: "img",
                    src: params.row.cover_img
                  }
                }),
                h(
                  "div",
                  {
                    attrs: {
                      class: "info"
                    }
                  },
                  [
                    h(
                      "div",
                      {
                        attrs: {
                          class: "title"
                        }
                      },
                      params.row.name
                    ),
                    h(
                      "div",
                      {
                        attrs: {
                          class: "time"
                        }
                      },
                      "创建时间: " +
                        moment(params.row.create_time).format("YYYY-MM-DD")
                    )
                  ]
                )
              ]
            );
          }
        },
        {
          title: "类型",
          key: "element_type",
          align: "center",
          minWidth: 100
        },
        {
          title: "实际价格",
          key: "price",
          align: "center",
          minWidth: 100
        },
        {
          title: "原始价格",
          key: "original_price",
          align: "center",
          minWidth: 100
        },
        {
          title: "状态",
          key: "state",
          align: "center",
          minWidth: 100,
          render: (h, params) => {
            let state_arr = this.stateListSelect.filter(
              e => e.state == params.row.state
            );
            return h("span", state_arr[0].name);
          }
        },
        {
          title: "相关专栏",
          key: "package_name",
          align: "center",
          minWidth: 130,
          // render: (h, params) => {
            // let str = "无";
            // if (params.row.packages.length > 0) {
            //   str = "";
            //   str += ";" + params.row.packages.map(e => e.package_name);
            //   str = str.substr(1);
            // }
            // return h("span", str);
          // }
        },{
          title: "操作",
          key: "action",
          align: "left",
          fixed: "right",
          width: 150,
           render: (h, params) => {
             let btnTxt = ''
             if(this.searchForm.module_type === 'choiceness'){
                btnTxt = "移出精选"
             }
             if(this.searchForm.module_type === 'camp'){
                btnTxt = "移出训练营"
             }
             return h("div",[h(
                "Button",
                {
                  props: {
                    type: "text",
                    size: "small",
                  },
                  style: {
                    color: "#1975E0",
                    padding: "0px",
                    marginRight: "15px"
                  },
                  on: {
                    click: () => {
                   this.handleRemoveModule(params.row.module_id)
                    }
                  }
                },
                btnTxt
              )])
           }
          }],
      moduleListLoading: false,
      total_count:0,
      moduleList:[],
      searchForm: {
        element_type:'',
        module_type: "choiceness",
        keyword: "",
        page_size:10,
        page_num:1
      }
    };
  },
  mounted() {
    this.init();
  },
  computed:{
    ...mapState({
      articleTypeList: state => state.deArticle.articleTypeList,
    }),
    ...mapGetters([
      "stateListSelect"
    ])
  },
  methods: {
    init() {
      this.handleGetModuleList()
    },
    handleGetModuleList(payload = {}){
      this.moduleListLoading = true
      moduleManageApi.getModuleList(Object.assign(this.searchForm,payload)).then(res=>{
        this.moduleListLoading = false
        this.total_count = res.data.total
        this.moduleList = res.data.result
        if(this.total_count != 0 && this.searchForm.page_num > 1 && this.moduleList.length == 0){
          this.searchForm.page_num -= 1
          this.handleGetModuleList()
        }
      })
    },
    tabChange(tabIndex) {
      if(tabIndex === 0){
        this.searchForm.module_type = "choiceness"
      }
      if(tabIndex === 1){
        this.searchForm.module_type = "camp"
      }
       this.searchForm.page_num = 1
       this.handleGetModuleList()
    },
    handleRemoveModule(id){
      this.$Modal.confirm({
        title: "提示信息",
        content: "确认移除吗？",
        onOk: res => {
          moduleManageApi.removeModule({module_id:id}).then(res => {
            if (res.res_code == 1) {
              this.$Message.success("移除成功！");
              this.handleGetModuleList();
            } else {
              this.$Message.error("移除失败！");
            }
         })
        }
      });
      
    },
    search() {
      this.handleGetModuleList()
    },
    handleReset() {
      this.searchForm.element_type = ""
      this.searchForm.keyword = ""
      this.handleGetModuleList()
    },
    pageSizeChange(pageSize){
      this.searchForm.page_size = pageSize
      this.handleGetModuleList()
    },
    pageIndexChange(pageIndex){
      // console.log(pageIndex)
      this.searchForm.page_num = pageIndex
      this.handleGetModuleList()
    }
  }
};
</script>

