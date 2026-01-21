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
      <BreadcrumbItem>订单管理</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">
          <!-- <span>产品名称:</span>
          <Input v-model="searchForm.buy_name" placeholder="请输入产品名称" style="width: 120px"></Input> -->
          <!-- <span>选择类型:</span> -->
          <Select v-model="searchForm.type" placeholder="产品类型" style="width:120px" @on-change="handleGetOrderLis">
            <Option v-for="item in typeList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select>
          <Select v-model="searchForm.order_origin" placeholder="支付方式" style="width:120px" @on-change="handleGetOrderLis">
            <Option v-for="item in stateList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select>
          <!-- <span>用户昵称:</span> -->
          <Input v-model="searchForm.buy_name" placeholder="请输入产品名称" style="width: 120px"></Input>
          <Input v-model="searchForm.nickname" placeholder="请输入用户昵称" style="width: 120px"></Input>
          <Input v-model="searchForm.phone" placeholder="请输入手机号" style="width: 120px"></Input>
          <!-- <span>创建日期:</span>
          <DatePicker type="date" v-model="searchForm.create_time" @on-change="handleGetDate" placeholder="选择时间" style="width: 200px"></DatePicker> -->
          <!-- <span>支付状态:</span>
          <Select v-model="searchForm.state" style="width:120px" @on-change="handleGetOrderLis">
            <Option v-for="item in stateList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select> -->
          <!-- <span>订单来源:</span>
          <Select v-model="searchForm.order_origin" style="width:120px" @on-change="handleGetOrderLis">
            <Option v-for="item in orderOriginList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select> -->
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
         <Table :loading="orderListLoading" :columns="orderListDef" :data="orderList"></Table>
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
    <!-- 订单详情模态框 -->
    <Modal class="my-modal" v-model="showOrderDetailModal" :mask-closable="false" title="订单详情" width="1000px">
      <div slot="close"></div>
         <Form :label-width="80" inline>
          <FormItem label="产品名称:">
              <Input type="text" disabled v-model="currentOrder.buy_name" style="width:500px" placeholder="产品名称">
              </Input>
          </FormItem>
          <FormItem label="订单ID:">
              <Input type="text" disabled v-model="currentOrder.order_id" style="width:500px" placeholder="订单ID">
              </Input>
          </FormItem>
          <br>
          <FormItem label="创建时间:">
              <Input type="text" disabled v-model="currentOrder.create_time" placeholder="创建时间">
              </Input>
          </FormItem>
          <FormItem label="用户ID:">
              <Input type="text" disabled v-model="currentOrder.user_id" placeholder="用户ID">
              </Input>
          </FormItem>
          <FormItem label="手机号:">
              <Input type="text" disabled v-model="currentOrder.phone" placeholder="手机号">
              </Input>
          </FormItem>
          <FormItem label="订单价格:">
              <Input type="text" disabled v-model="currentOrder.price" placeholder="订单价格">
              </Input>
          </FormItem>
          <br>
          <FormItem label="备注:">
              <Input v-model="currentOrder.more" type="textarea" :autosize="{minRows: 2,maxRows: 5}" style="width:850px" placeholder="请填写备注"></Input>
          </FormItem>
          <FormItem>
            <Button type="primary" @click="handleSubmitMore()">提交备注信息</Button>
        </FormItem>
        </Form>
       <div slot="footer">
         <Button type="primary" @click="showOrderDetailModal = false">确定</Button>
       </div>
    </Modal>
  </div>
</template>
<script>
var moment = require("moment");
import * as orderManageApi from "@/api/order.js";
import { mapState, mapGetters } from 'vuex';
export default {
  name: "ModuleManage",
  data() {
    return {
      typeList: [
        {
          label: "词书",
          value: 1
        },
        {
          label: "实体书",
          value: 2
        }
      ],
      stateList:[ 
        {
          label: "微信",
          value: 1
        },
        {
          label: "免费",
          value: 2
        },
        {
          label: "图书增值",
          value: 3
        }
      ],
      orderOriginList:[
        {
          label: "全部",
          value: ''
        },{
          label: "付费",
          value: 1
        },
        {
          label: "图书验证",
          value: 2
        },
        {
          label: "免费",
          value: 3
        },
        {
          label: "兑换码",
          value: 4
        },
        ],
      orderListDef:[{
          title: "订单ID",
          key: "order_id",
          align: "center",
          width: 300
        },
        {
          title: "产品类型",
          key: "type",
          align: "left",
          width: 150,
          render: (h, params) => {
            return h(
              "div",
              {
                attrs: {
                  class: "img-title"
                }
              },
              this.typeMap[params.row.type]
            );
          }
        },
        {
          title: "产品名称",
          key: "buy_name",
          align: "center",
          width: 200
        },
        {
          title: "产品价格",
          key: "price",
          align: "center",
          width: 200
        },
         {
          title: "用户ID",
          key: "user_id",
          align: "center",
          width: 150
        },
        {
          title: "用户昵称",
          key: "nickname",
          align: "center",
          width: 200
        },
        {
          title: "用户手机号",
          key: "phone",
          align: "center",
          width: 150
        },
        {
          title: "支付方式",
          key: "order_origin",
          align: "center",
          width: 150,
           render: (h, params) => {
            return h(
              "div",
              {
                attrs: {
                  class: "img-title"
                }
              },
              this.stateMap[params.row.order_origin]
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
                   this.handleSelectCurrentOrder(params.row)
                    }
                  }
                },
                "设置订单信息"
              )])
           }
          }],
      orderListLoading: false,
      total_count:0,
      orderList:[],
      searchForm: {
        state:"",
        order_origin:"",
        buy_name:'',
        order_type: "",
        nickname: "",
        create_time:"",
        page_size:10,
        page_index:1
      },
      typeMap:{
        1:"词书",
        2:'实体书'
      },
      stateMap:{
        1:"微信",
        2:"免费",
        3:"图书增值"
      },
      showOrderDetailModal:false,
      currentOrder:{}
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetOrderLis()
    },
    handleGetOrderLis(payload = {}){
      this.orderListLoading = true
      orderManageApi.getOrderList(Object.assign(this.searchForm,payload)).then(res=>{
        this.orderListLoading = false
        this.total_count = res.data.count
        this.orderList = res.data.orderList
        // console.log(this.moduleList);
        
        if(this.total_count != 0 && this.searchForm.page_index > 1 && this.moduleList){
          this.searchForm.page_index -= 1
          this.handleGetOrderLis()
        }
      })
    },
    search() {
      this.searchForm.page_index = 1
      this.handleGetOrderLis()
    },
    handleReset() {
      this.searchForm.type = ""
      this.searchForm.state = ""
      this.searchForm.order_origin= ""
      this.searchForm.buy_name = ""
      this.searchForm.order_type = ""
      this.searchForm.nickname = ""
      this.searchForm.create_time = ""
      this.searchForm.phone = ""
      this.handleGetOrderLis()
    },
    pageSizeChange(pageSize){
      this.searchForm.page_size = pageSize
      this.handleGetOrderLis()
    },
    pageIndexChange(pageIndex){
      // console.log(pageIndex)
      this.searchForm.page_index = pageIndex
      this.handleGetOrderLis()
    },
    handleGetDate(date){
      this.searchForm.create_time = date
      this.search()
    },
    // 选择当前订单,并打开模态框展示详情
    handleSelectCurrentOrder(payload){
      this.currentOrder = payload
      this.showOrderDetailModal = true
    },
    handleSubmitMore(){
      if(this.currentOrder.more.trim()===""){
        this.$Message.info("请填写备注")
        return
      }
      orderManageApi.setOrderInfo({id:this.currentOrder.id,more:this.currentOrder.more}).then(res => {
        this.$Message.info("备注信息保存成功")
      })
    }
  }
};
</script>

