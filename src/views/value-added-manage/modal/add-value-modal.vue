<template>
  <div class="addValueAddedBookModal">
    <Modal v-model="showAddValueAddedBookModal" title="添加增值图书" width="800px">
      <Form ref="formValidate" :labelWidth="80" inline>
        <FormItem label="增值类型" prop="type">
          <Select v-model="type" style="width:200px" @on-change="handleGetValueAddedListByType">
            <Option v-for="item in typeList" :value="item.value" :key="item.value">{{ item.label }}</Option>
          </Select>(请先选择要添加的增值资源类型,当前每次添加一种类型资源)
        </FormItem>
      </Form>
      <template>
            <Table
            border
            ref="selection"
            :columns="valueAddedListTableHeader"
            :data="valueAddedList"
            @on-selection-change="handleSelect"
          ></Table>
          <div class="m-t needTableFooterHeight" v-if="type!==4">
            <Page class="f-r" :total="valueAddedListTotal" :current="searchForm.page_index" @on-change="pageOnChange"></Page>
          </div>
      </template>    
      <p slot="footer">
        <Button type="ghost" @click="handleReset('formValidate')" style="margin-left: 8px">取消</Button>
        <Button type="primary" @click="handleAddValueAddedForBook()">添加</Button>
      </p>
    </Modal>
  </div>
</template>

<script>
import util from "@/libs/util";
import * as valueAddedApi from "@/api/value-added-manage.js";
import * as articlesApi from "@/api/daily-english/article";
import * as categoryApi from "@/api/daily-english/category";
import * as examApi from "@/api/daily-english/exam";
import {getApplets} from "@/api/daily-english/book";
export default {
  name: "addValueAddedBookModal",
  data() {
    return {
      showAddValueAddedBookModal: false,
      type: "", // 增值类型
      addValueAddedBookForm: [],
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
        {
          value: 4,
          label: "小程序"
        }
      ],
      valueAddedListTableHeader: [
        {
          type: "selection",
          width: 60,
          align: "center",
        },
        {
          title: "增值对象ID",
          key: "id"
        },
        {
          title: "增值对象名称",
          key: "name"
        }
      ],
      valueAddedList: [],
      valueAddedListTotal: 0,
      searchForm: {
        state:1,
        page_index: 1,
        page_size: 10
      }
    };
  },
  methods: {
    // 添加增值图书
    handleAddValueAddedForBook() {
       let bookForm = []
       for(var i=0;i<this.valueAddedList.length;i++){
         let item = this.valueAddedList[i]
         if(item._checked){
          if(!item.url&&this.type==4){
            this.$Message.warning("请填写跳转地址")
            return false
          }
          let param = { 
              object_id : item.id,
              book_id : Number(this.$route.params.bookId),
              type : this.type
            }
            if(this.type==4){
              param.url=item.url
            }
           bookForm.push(param)
         }
       }
      if (bookForm.length != 0) {
        valueAddedApi.bindValueAdded({params:bookForm}).then(res => {
          this.$Message.info(res.msg)
          this.showAddValueAddedBookModal = false
          this.$emit('updateValueAddedList')
        });
      }else{
        this.$Message.warning("至少选中一个")
      }
    },
    handleReset(name) {
      this.showAddValueAddedBookModal = false;
    },
    pageOnChange(page) {
      this.handleGetValueAddedList(page);
    },
   
    handleSelect(valArr) {
     let arr =this.setTableChecked(this.valueAddedList,0)
      if(valArr.length==0){
         this.valueAddedList=arr;
      }
      valArr.forEach(v => {
          this.valueAddedList=this.setTableChecked(this.valueAddedList,1,v.id)
        
      });
    },
    handleGetValueAddedListByType(val) {
      this.searchForm.page_index = 1;
       this.setColumn(0)
      switch (val) {
        case 1:
          this.handleGetPackageList();
          break;
        case 2:
          this.handleGetArticleList();
          break;
        case 3:
          this.handleGetExamList();
          break;
        case 4:
          this.setColumn(1)
          this.handleGetApplets();
          break;
      }
    },
    handleGetValueAddedList(page){
      this.searchForm.page_index = page;
      switch (this.type) {
        case 1:
          this.handleGetPackageList();
          break;
        case 2:
          this.handleGetArticleList();
          break;
        case 3:
          this.handleGetExamList();
          break;
        case 4:
          this.handleGetApplets();
          break;
      }
    },
    // 获取文章列表
    handleGetArticleList() {
      articlesApi.getArticleList(this.searchForm).then(res => {
        this.valueAddedList = res.msg.products;
        this.valueAddedList.forEach(v => {
          v.id = v.product_id;
        });
        this.valueAddedListTotal = res.msg.total_count;
      });
    },
    // 获取专栏列表
    handleGetPackageList() {
      categoryApi.getCategoryList(this.searchForm).then(res => {
        this.valueAddedList = res.msg.packages;
        this.valueAddedList.forEach(v => {
          v.id = v.package_id;
        });
        this.valueAddedListTotal = res.msg.total_count;
      });
    },
    // 获取测评列表
    handleGetExamList() {
      let param = Object.assign({},this.searchForm)
      if(param.page_index>0){
        param.page_index -= 1
      }
      examApi.getExerciseList(Object.assign(param,{exercise_type:3}) ).then(res => {
        this.valueAddedList = res.msg.exercises;
        this.valueAddedList.forEach(v => {
          v.id = v.exercise_id;
          v.name = v.exercise_name;
        });
        this.valueAddedListTotal = res.msg.total_count;
      });
    },
    // 获取小程序列表
    handleGetApplets() {
      getApplets().then(res => {
        res.data.map(item=>{
          item.url = ""
        })
          this.valueAddedList = res.data
      });
    },
     //设置table-checkout状态 _statu 0重置 1 设置 _id:勾选的id 
    setTableChecked(_table_data,_statu=0,_id){
      let arr= [..._table_data]
      arr.map((item,index)=>{
          if(_statu===0){
            item._checked = false
          }else{
            if(item.id===_id){
              item._checked = true 
            }
          }
      })
      return arr
    },
     //设置table-Column字段 _statu 0删除 1 添加 
    setColumn(_statu){
      let colum = this.valueAddedListTableHeader
      let urls={
          title: "跳转路径",
          align: "center",
          key: "url",
          render: (h, params) => {
            return h("Input", {
              props: {
                type: "text",
                value: params.row.url||"",
                disabled:params.row._checked?false:true,
                placeholder: "请输入.."
              },
              on: {
                 "on-blur": e => {
                  params.row.url = e.target.value;
                  this.valueAddedList[params.index] = params.row;
                }
              }
            });
          }
        }
      if(_statu===0&&colum[colum.length-1].title==="跳转路径"){
        colum.pop()
      }
       if(_statu===1&&colum[colum.length-1].title!=="跳转路径"){
        colum.push(urls)
      }
    },
  }
};
</script>
