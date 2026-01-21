<template>
  <Modal v-model="showAddBookModal" title="添加增值图书" width="800px">
      <Form :labelWidth="80" inline>
        <FormItem label="图书ID:" prop="type">
          <Input v-model="searchForm.id" placeholder="图书ID搜索"></Input>
        </FormItem>
         <FormItem label="" prop="type">
          <Button  type="primary" icon="search" @click="handleSearchBook">搜索</Button>
        </FormItem>
      </Form>
      <div class="bookDetail">
        <p><span>图书名称:</span>{{valueAddedBook.title}}</p>
        <p><span>图书学科:</span>{{valueAddedBook.subject_id}}</p>
        <p><span>图书年级:</span>{{valueAddedBook.grade_id}}</p>
        <p><span>图书图片:</span><img width="100" :src="valueAddedBook.img_url" alt=""></p>
      </div>
      <p slot="footer">
        <Button type="ghost" @click="handleReset()" style="margin-left: 8px">取消</Button>
        <Button type="primary" @click="handleAddValueAddedBook()">添加</Button>
      </p>
  </Modal>
</template>

<script>
import * as valueAddedApi from "@/api/value-added-manage.js";
export default {
  name:"addBookModal",
  data(){
    return {
      showAddBookModal:false,
      searchForm:{
        id:'',
        page_index:0,
        page_size:15
      },
      valueAddedBook:{},
      addBookParams:{}
    }
  },
  methods:{
    handleSearchBook(){
      valueAddedApi.getBooks(this.searchForm).then(res => {
        if(res.data.rows && res.data.rows.length != 0){
          this.valueAddedBook = res.data.rows[0]
          this.valueAddedBook.subject_id = this.$store.state.app.subjectListMap[this.valueAddedBook.subject_id]
          this.valueAddedBook.grade_id = this.$store.state.app.gradeListMap[this.valueAddedBook.grade_id]
        }else{
          this.$Message.info("没有搜索到该图书！")
        }
        
      })
    },
    handleAddValueAddedBook(){
      // if(!this.addBookParams.params){
      //   return
      // }
      this.addBookParams = {
        params:[
          {
            book_id:this.valueAddedBook.id,
            type:1,
            object_id:1,
            status:2
          }
        ]
      }
      valueAddedApi.bindValueAdded(this.addBookParams).then(res=>{
        if(res.res_code == 1){
          this.$Message.info("添加成功！")
          this.handleReset()
          this.$emit("updateValueAddedBookList")
        }else{
          this.$Message.error("添加失败！")
        }
      })
    },
    handleReset(){
      this.valueAddedBook = {}
      this.searchForm.id = ''
      this.showAddBookModal = false
    }
  }
}
</script>

<style lang="less" scoped>
.bookDetail{
  p{
    span{
      display: inline-block;
      width: 80px;
      text-align: right;
      padding:10px 12px 10px 0;
    }
  }
}
</style>