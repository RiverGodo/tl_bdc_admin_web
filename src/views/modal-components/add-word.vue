<template>
  <Modal class="common-dialog add-user-dialog" v-model="showModal" :title="addtitle">
    <div v-show="!addError">
      <div v-if="type == 1" class="add_top">
        <p class="add_title">{{ this.addData[3] }}</p>
        <div class="add_top_end">
          <p>学段：{{ this.addData[0] | stage }}</p>
          <p>年级：{{ this.addData[1] | type }}</p>
          <p>价格：{{ this.addData[2] }}</p>
        </div>
      </div>
      <p class="add_main_title">*每个词汇一行，向词书内添加单词时，请确保已将所有单词导入至词汇列表，否则无法添加成功</p>
      <Input v-model="wordList" placeholder="点击输入框添加单词" type="textarea" size="large" :rows="10"></Input>
    </div>
    <div v-show="addError">
      <p class="add_err_title">{{errTitle}}</p>
      <div class="add_err_block">
        <p v-for="(item, index) in errList" v-show="errtype1" :key="index">{{ item }}</p>
         <p v-for="(item, index) in errList" v-show="!errtype1" :key="index">{{ item.word }}</p>
      </div>
    </div>
    <div class="slotfoot" slot="footer">
      <Button type="ghost" size="large" @click="showModal = false" long>取消返回</Button>
      <Button
        v-show="!addError"
        type="primary"
        size="large"
        long
        :loading="btnDisabled"
        @click="addWord(true)"
      >保存</Button>
      <Button
        v-show="addError"
        type="primary"
        size="large"
        long
        :loading="btnDisabled"
        @click="showModal = false"
      >保存</Button>
    </div>
  </Modal>
</template>

<script>
import * as wordsingleApi from "@/api/wordsingle.js";
export default {
  name: "addWord",
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    type: {
      // 1总词库词汇添加  2 词书词汇添加
      type: Number
    },
    addData: {
      type: Array
    },
    chapterId: {
      type: Number,
      default: -1
    }
  },
  data() {
    return {
      showModal: false,
      btnDisabled: false,
      wordList: "",
      addtitle: "添加词汇",
      addError: false,
      errList: [],
      errTitle:"词书添加词汇失败，以下词汇【词汇列表】内无相应单词，请先将全部词汇添加至【词汇列表】",
      errtype1:true
    };
  },
  filters: {
    stage: param => {
      if (param == 1) {
        return "初中";
      }
      if (param == 2) {
        return "高中";
      }
    },
    type: function(param) {
      let arr = (param + "").split("");
      let str = "";
      if (arr[0] == 1) {
        str += "初";
      } else if (arr[0] == 2) {
        str += "高";
      }
      if (arr[1] == 0) {
        str += "考";
      } else if (arr[1] == 1) {
        str += "一";
      } else if (arr[1] == 2) {
        str += "二";
      } else if (arr[1] == 3) {
        str += "三";
      }
      return str;
    }
  },
  watch: {
    isShow: function(value) {
      if (value) {
        this.showModal = true;
        // console.log(this.addData);
      }
    },
    showModal: function(value) {
      if (!value) {
        (this.addtitle = "添加词汇"),
          (this.addError = false),
          (this.errList = []),
          (this.wordList = "");
        this.$emit("closeAdd");
      }
    }
  },
  methods: {
    addWord() {
      let ads = this.wordList;
      let apds = ads.split("\n")
      for (let i = 0; i < apds.length; i++) {
        if (apds[i].trim() == "" || apds[i] == "") {
          apds.splice(i,1)
          i = i-1
        }
      }
      if (this.type == 2) {
        if (apds) {
          wordsingleApi
            .addWordbase({ word_list: apds })
            .then(res => {
              if (res.res_code == 1) {
                this.wordList = "";
                this.$parent.init();
                this.$Message.success(res.msg);
              } else {
                this.$Message.error(res.msg);
              }
            });
          this.showModal = false;
        } else {
          this.$Message.error("请输入单词");
        }
      } else {
        if (apds) {
          let payload = {
            word_list: apds,
            group_id: parseInt(this.$route.query.id)
          };
          if (this.chapterId > 0) {
            payload.chapter_id = this.chapterId;
          }
          wordsingleApi.addWordgroup(payload).then(res => {
            if (res.res_code == 1) {
              this.wordList = "";
              this.$parent.init();

              let info = ``
              if(res.data && res.data.repeatList.length > 0){
                // info+='添加成功！（词书内已存在单词被过滤掉了哦，仅加入为存在单词）'
                // this.$Message.warning({
                //   content:info,
                //   duration:5
                // })
                // this.showModal = false;
                this.addtitle = "添加词汇失败";
                this.errTitle = "以下词汇其他章节已存在，请勿重复添加"
                this.errtype1 = false
                this.errList = res.data.repeatList;
                this.addError = true;
                return
              }

              this.$Message.success(res.msg);
              this.showModal = false;
            } else {
              this.addtitle = "添加词汇失败";
              this.errTitle = "词书添加词汇失败，以下词汇【词汇列表】内无相应单词，请先将全部词汇添加至【词汇列表】"
              this.errtype1 = true
              this.errList = res.data;
              this.addError = true;
              this.$Message.error(res.msg);
            }
          });
        } else {
          this.$Message.error("请输入单词");
        }
      }
    }
  }
};
</script>

<style lang="less" scoped>
.ivu-select-item {
  &.others {
    padding-left: 32px;
  }
}
.slotfoot {
  display: flex;
  align-items: center;
  width: 20rem;
  justify-content: space-around;
  margin: 0 auto;
}
.add_top {
  .add_title {
    color: rgba(54, 62, 79, 1);
    // font-size: 14px;
    text-align: left;
    font-family: SourceHanSansSC-regular;
    margin-bottom: 0.5rem;
  }
  .add_top_end {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
    p {
      margin-right: 1rem;
    }
  }
}
.add_main_title {
  color: rgba(238, 14, 14, 1);
  text-align: left;
  font-family: SourceHanSansSC-regular;
  margin-bottom: 1rem;
}
.add_err_title {
  margin-bottom: 1rem;
}
.add_err_block {
  width: 48rem;
  min-height: 10rem;
  border: 1px solid rgba(187, 187, 187, 1);
  p {
    margin-left: 1rem;
    margin-bottom: 0.5rem;
    margin-top: 0.5rem;
  }
}
</style>
