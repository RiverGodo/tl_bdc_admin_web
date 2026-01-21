<style lang="less">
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
.ivu-upload-list {
  margin-top: 0 !important;
}
.ivu-upload-select {
  display: flex !important;
  align-items: center !important;
}
.ivu-icon-ios-arrow-down {
  position: absolute;
  right: 10px;
  top: 12px;
}
// .ivu-form-item{
//   margin-bottom: 10px !important;
// }
</style>

<template>
  <Modal class="common-dialog add-user-dialog" v-model="showModal" :title="title">
    <Form
      ref="addWordForm"
      :model="addWordForm"
      :rules="ruleValidate"
      label-position="right"
      :label-width="80"
      v-show="type == 2"
    >
      <FormItem label="单词" prop="wordS">
        <Input v-model="addWordForm.wordS" placeholder="点击输入框可以修改" style="width: 20%;" />
        <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
      </FormItem>
      <FormItem label="音标" prop="us_phonetic">
        <Input v-model="addWordForm.us_phonetic" placeholder="点击输入框可以修改" style="width: 20%;" />
        <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
      </FormItem>
      <FormItem label="词频" type="Number" prop="rate">
        <div style="display: flex; align-item: center;">
          <Input style="width: 20%;" v-model="rate" placeholder="请输入词频" />
          <span style="margin-left: 0.5rem;">点击输入框可以修改</span>
        </div>
      </FormItem>
      <FormItem label="单词发音" prop="music">
        <div style="display: flex; align-items: center;" class="vioces">
          <Icon
            style="margin-right: 20px;"
            @click="playVoice(loadvoice)"
            type="ios-volume-high"
            size="30"
          />
          <span style="margin-right: 20px;" v-show="isupload">
            {{
            isupload
            }}
          </span>
          <Upload :before-upload="voiceUpload" :loading="voiceUploading" action :format="['mp3']">
            <Button type="primary" size="small">修改发音文件</Button>
          </Upload>
          <p style="margin-left: 20px;">只能上传mp3文件</p>
        </div>
      </FormItem>
      <FormItem label="详细释义" prop="interpretation">
        <div
          v-for="(item, index) in explanation"
          :key="index"
          class="interpretation_single"
          v-show="item.operate != -1"
        >
          <Dropdown
            style="margin-right: 20px; width: 140px;"
            @on-click="changeMenu($event, item.explains)"
            trigger="click"
          >
            <Button style="width: 100%;" type="primary">
              {{ helperChangeName(item.part_speech_id) }}
              <Icon type="ios-arrow-down"></Icon>
            </Button>
            <DropdownMenu slot="list">
              <DropdownItem
                v-for="(sppech, index) in speechList"
                :key="'spe' + index"
                :name="sppech.id"
              >{{ sppech.name }}({{ sppech.abbr }})</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <div class="prepresition">
            <Input
              style="width: 380px;"
              v-model="item.explains"
              placeholder="请输入详细释义"
              type="textarea"
              :autosize="true"
            />
            <Icon
              @click="delPreSingle(item.explains, item.id)"
              class="iconclose"
              type="ios-trash-outline"
              size="20"
            />
          </div>
          <p>点击输入框可以修改</p>
        </div>
        <Button @click="addPreList()" type="warning">增加释义</Button>
      </FormItem>
      <div v-for="(item, index) in sentence" :key="index" v-show="item.operate != -1">
        <FormItem :label="'例句' + sentenIndex(index,item.sentence)" prop="sentence">
          <div style="display: flex; align-item: center; margin-bottom: 10px;">
            <div class="prepresition">
              <Input style="width: 400px;" v-model="item.sentence" placeholder="请输入英文例句" />
              <Icon
                @click="delSentenceSingle(item.sentence, item.id)"
                class="iconclose"
                type="ios-trash-outline"
                size="20"
              />
            </div>
            <p>点击输入框可以修改</p>
          </div>
          <div style="display: flex; align-item: center;">
            <Input style="width: 400px;" v-model="item.explains" placeholder="请输入英文例句释义" />
            <p style="margin-left: 30px;">点击输入框可以修改</p>
          </div>
        </FormItem>
        <FormItem label="读音" prop="sound">
          <!--  -->
          <div class="vioces">
            <div style="display: flex; align-items: center;">
              <Icon
              style="margin-right: 20px;"
              @click="playVoice(item.sound)"
              type="ios-volume-high"
              size="30"
            />
            <span>{{item.sound}}</span>
            </div>
            <div style="display: flex; align-items: center;">
              <span style="margin-right: 20px;" v-show="item.uploadname">
                {{
                item.uploadname
                }}
              </span>
              <Button type="primary" size="small" @click="handleGetAliTts(item)">获取发音</Button>&nbsp;&nbsp;&nbsp;
              <Upload
                :before-upload="soundUpload"
                :loading="voiceUploading"
                action
                :format="['mp3']"
              >
                <Button @click="changeSound(index + 1)" type="primary" size="small">修改发音文件</Button>
              </Upload>
              <p style="margin-left: 20px;">只能上传mp3文件</p>
            </div>
          </div>
        </FormItem>
      </div>
      <FormItem>
        <Button @click="addSentenceList()" type="warning">增加例句</Button>
      </FormItem>
      <FormItem label="派生词" prop="derivative">
        <div
          style="display: flex; align-item: center; margin-bottom: 10px;"
          v-for="(item, index) in derivative_old"
          :key="index"
        >
          <Input style="width: 190px;" v-model="item.better" placeholder="请输入单词关系" />&nbsp;&nbsp;&nbsp;:&nbsp;&nbsp;
          <Input style="width: 190px;" v-model="item.explain" placeholder="english" />
          <Icon
            @click="delDerivativeSingle(item.better)"
            type="ios-trash-outline"
            style="
              color: red;
              cursor: pointer;
              margin-left: 10px;
              margin-right: 10px;
              line-height: 32px;
            "
            size="20"
          />
          <p>点击输入框可以修改</p>
        </div>
        <Button @click="addDerivativeList()" type="warning">增加派生词</Button>
      </FormItem>
    </Form>
    <div v-show="type == 2" class="slotfoot" slot="footer">
      <Button type="ghost" size="large" @click="showModal = false" long>取消返回</Button>
      <Button type="primary" size="large" long :loading="btnDisabled" @click="ChangeWord(true)">保存</Button>
    </div>
    <div v-show="type == 1">
      <p v-show="explantype == 1" class="blocktitle">释义获取中，不要关闭网页，请耐心等待……</p>
      <div v-show="explantype == 2" class="blocks">
        <!-- <img src="" alt=""> -->
        <Icon color="green" type="checkmark-circled"></Icon>
        <p>释义全部获取成功</p>
      </div>
      <div v-show="explantype == 3" class="blocks">
        <!-- <img src="" alt=""> -->
        <Icon color="red" type="close-circled"></Icon>
        <p>部分词汇获取释义失败</p>
      </div>
      <Progress :status="status" :percent="explanpercent"></Progress>
      <p v-show="explantype == 1">
        共{{ explansuccessdata.count }}词，已获取{{
        explansuccessdata.complete.length
        }}，剩余{{
        explansuccessdata.count - explansuccessdata.complete.length
        }}
      </p>
      <p v-show="explantype == 3">
        共{{ explansuccessdata.count }}词，已获取{{
        explansuccessdata.complete.length
        }}，失败{{ explansuccessdata.fail.length }}
      </p>
      <div v-show="explantype == 3" class="bottom_block">
        <p class="bottom_block_title">以下词汇获取释义失败，无法从词典检索到词汇信息，请仔细检查</p>
        <div class="bottom_end">
          <p v-for="(item, index) in explansuccessdata.fail" :key="index">{{ item.word }}</p>
        </div>
      </div>
    </div>
    <div v-show="type == 1 && explantype != 1" class="slotfoot" slot="footer">
      <Button type="primary" size="large" long :loading="btnDisabled" @click="CloseModle()">确认</Button>
    </div>
  </Modal>
</template>

<script>
import * as wordsingleApi from "@/api/wordsingle.js";
import { mapState } from "vuex";
import {
  ossSFileHost,
  ossMvHost,
  getOssSign,
  uploadToAliyun
} from "@/api/aliyunOss";
export default {
  name: "changeWord",
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    wordinfo: {
      type: Object
    },
    title: {
      type: String
    },
    type: {
      type: Number,
      default: 1
    },
    explandata: {
      type: Array
    }
  },
  data() {
    return {
      ruleValidate: {
        wordS: {
          required: true,
          message: "单词不能为空",
          triggle: "blur"
        },
        us_phonetic: {
          required: true,
          message: "音标不能为空",
          triggle: "blur"
        }
      },
      btnDisabled: false,
      addWordForm: {
        wordS: "",
        us_phonetic: ""
      },
      showModal: false,
      voicefile: "",
      uploadPercent: 0,
      loadvoice: "",
      voiceUploading: false,
      isupload: "",
      explantype: 1,
      explanpercent: 0,
      status: "active",
      explansuccessdata: {
        count: "",
        complete: [],
        fail: []
      },
      explanation: [
        {
          id: 0,
          part_speech_id: 1,
          explains: "",
          operate: 1
        }
      ],
      sentence: [
        {
          id: 0,
          sentence: "",
          explains: "",
          sound: "",
          operate: 1,
          uploadname: ""
        }
      ],
      derivative_old: [
        {
          better: "",
          explain: ""
        }
      ],
      derivative: [],
      rate: 0,
      soundsindex: 0
    };
  },
  computed: {
    ...mapState({
      speechList: state => state.partSpeech.speechList
    })
  },
  watch: {
    isShow: function(value) {
      if (value) {
        this.showModal = true;
        this.addWordForm = this.wordinfo;
        this.addWordForm.wordS = this.wordinfo.word;
        this.loadvoice = this.addWordForm.us_sound;
        wordsingleApi
          .wordDetail({ word_id: this.wordinfo.word_id })
          .then(res => {
            // console.log(res);
            let delres = res.data[0];
            let _arr = [];
            delres.explanations.map((item, index) => {
              _arr.push(Object.assign({}, item, { operate: 2 }));
            });
            this.explanation = [];
            this.explanation = _arr;
            let _ass = [];
            delres.sentences.map((item, index) => {
              _ass.push(Object.assign({}, item, { operate: 2 }));
            });
            this.sentence = [];
            this.sentence = _ass;
            this.rate = delres.rate == -1 ? "" : delres.rate;
            this.derivative = JSON.parse(delres.derivative);
            this.derivative_old = [];
            for (let i = 0; i < this.derivative.length; i++) {
              this.derivative_old.push({
                better: this.derivative[i].split(":")[0],
                explain: this.derivative[i].split(":")[1]
              });
            }
          });
        if (this.type == 1) {
          for (let i = 0; i < this.explandata.length; i++) {
            this.explandata[i].id = this.explandata[i].word_id;
          }
          // console.log(this.explandata);
          wordsingleApi
            .getExplains({ word_list: this.explandata })
            .then(res => {
              // console.log(res);
              if (res.res_code == 1) {
                // this.explanid = res.data
                this.proGress(res.data);
              } else {
                this.$Message.error(res.msg);
              }
            });
        }
      }
    },
    showModal: function(value) {
      if (!value) {
        this.isupload = "";
        (this.explansuccessdata = {
          count: "",
          complete: [],
          fail: []
        }),
          (this.explantype = 1),
          (this.explanpercent = 0),
          (this.status = "active"),
          this.$emit("closeModal");
      }
    }
  },
  methods: {
    helperChangeName(id) {
      if (id) {
        return (
          this.speechList.filter(item => item.id == id)[0].name +
          "(" +
          this.speechList.filter(item => item.id == id)[0].abbr +
          ")"
        );
      } else {
        return "未知";
      }
    },
    sentenIndex(index, item) {
      let aspd = this.sentence.filter(item => item.operate != -1);
      for (let i = 0; i < aspd.length; i++) {
        if (aspd[i].sentence == item) {
          return i + 1;
        }
      }
    },
    playVoice(src) {
      let auto = new Audio();
      auto.src = src;
      auto.play();
    },
    changeSound(index) {
      this.soundsindex = index;
    },
    addPreList() {
      let newExp = this.explanation.filter(item => item.operate != -1);
      console.log(newExp);
      if (newExp[newExp.length - 1]) {
        if (newExp[newExp.length - 1].explains) {
          this.explanation.push({
            id: 0,
            part_speech_id: 1,
            explains: "",
            operate: 1
          });
        } else {
          this.$Message.warning("请填写完详细释义后再添加");
        }
      } else {
        this.explanation.push({
          id: 0,
          part_speech_id: 1,
          explains: "",
          operate: 1
        });
      }
    },
    addSentenceList() {
      let newSen = this.sentence.filter(item => item.operate != -1);
      if (newSen[newSen.length - 1]) {
        if (
          newSen[newSen.length - 1].sentence &&
          newSen[newSen.length - 1].explains
        ) {
          this.sentence.push({
            id: 0,
            sentence: "",
            explains: "",
            sound: "",
            operate: 1,
            uploadname: ""
          });
        } else {
          this.$Message.warning("请填写完例句详情后再添加");
        }
      } else {
        this.sentence.push({
          id: 0,
          sentence: "",
          explains: "",
          sound: "",
          operate: 1,
          uploadname: ""
        });
      }
    },
    addDerivativeList() {
      if (this.derivative_old[this.derivative_old.length - 1]) {
        if (
          this.derivative_old[this.derivative_old.length - 1].better &&
          this.derivative_old[this.derivative_old.length - 1].explain
        ) {
          this.derivative_old.push({
            better: "",
            explain: ""
          });
        } else {
          this.$Message.warning("请填写完派生词后再添加");
        }
      } else {
        this.derivative_old.push({
          better: "",
          explain: ""
        });
      }
    },
    delPreSingle(text, id) {
      if (id == 0) {
        this.explanation = this.explanation.filter(
          item => item.explains != text
        );
      } else {
        for (let i = 0; i < this.explanation.length; i++) {
          if (this.explanation[i].id == id) {
            this.explanation[i].operate = -1;
          }
        }
      }
    },
    delSentenceSingle(text, id) {
      console.log(this.sentence);
      if (id == 0) {
        this.sentence = this.sentence.filter(item => item.sentence != text);
      } else {
        for (let i = 0; i < this.sentence.length; i++) {
          if (this.sentence[i].id == id) {
            this.sentence[i].operate = -1;
          }
        }
      }
    },
    delDerivativeSingle(text) {
      this.derivative_old = this.derivative_old.filter(
        item => item.better != text
      );
    },
    changeMenu(event, text) {
      for (let i = 0; i < this.explanation.length; i++) {
        if (this.explanation[i].explains == text) {
          this.explanation[i].part_speech_id = event;
        }
      }
    },
    proGress(id) {
      var interval = setInterval(() => {
        wordsingleApi.getExplainsProgress({ task_id: id }).then(res2 => {
          // console.log(res2);
          if (res2.res_code == 1) {
            this.explanpercent =
              (res2.data.complete.length / res2.data.count) * 100;
            this.explansuccessdata = res2.data;
          } else {
            clearInterval(interval);
            if (this.explansuccessdata.fail.length == 0) {
              this.status = "success";
              this.explantype = 2;
            } else {
              this.status = "wrong";
              this.explantype = 3;
            }
          }
        });
      }, 2000);
    },
    CloseModle() {
      this.$parent.init();
      this.showModal = false;
    },
    ChangeWord() {
      // console.log(this.derivative_old);
      this.derivative = [];
      for (let i = 0; i < this.derivative_old.length; i++) {
        this.derivative.push(
          this.derivative_old[i].better + ":" + this.derivative_old[i].explain
        );
      }
      this.derivative = this.derivative.filter(item => item != ":");

      if (this.type == 1) {
        // wordsingleApi.addWordbase({ word_list: this.addWordForm }).then(res => {
        //   // console.log(res);
        // });
      } else {
        this.addWordForm.us_sound = this.loadvoice;
        this.addWordForm.word = this.addWordForm.wordS;
        this.addWordForm.explanation = this.explanation;
        this.addWordForm.sentence = this.sentence;
        this.addWordForm.rate = this.rate ? parseInt(this.rate) : -1;
        this.addWordForm.derivative = this.derivative;
        wordsingleApi.updateWord(this.addWordForm).then(res => {
          if (res.res_code == 1) {
            this.$parent.init();
            this.$Message.success(res.msg);
          } else {
            this.$Message.warning(res.msg);
          }
          this.showModal = false;
        });
      }
    },
    voiceUpload(file) {
      this.ResourceUpload(file);
    },
    soundUpload(file) {
      this.ResourceUpload(file, this.soundsindex);
    },

    ResourceUpload(file, index) {
      let name_arr = file.name.split(".");
      let ext = name_arr[name_arr.length - 1];
      if (ext != "mp3") {
        this.$Message.warning("不支持上传该格式的文件！");
        return false;
      }
      var dir = "audio";
      dir = "/word/" + dir;
      this.voicefile = file.type;
      //   if (type == "analysis") {

      //     this.addQuestionForm.analysis_resource_type = file.type;
      //   } else {
      //     dir = "/question/" + dir;
      //     this.addQuestionForm.content_type = file.type;
      //   }
      var date = new Date();
      date = date.toGMTString();
      let config = {
        content_type: file.type,
        date: date,
        bucket: "tl-mv",
        dir: "daily-english" + dir,
        filename: file.name,
        type: "POST"
      };
      //   if (type == "analysis") {
      //     this.analysisResourceUploading = true;
      //   } else {
      //     this.resourceUploading = true;
      //   }
      this.voiceUploading = true;
      getOssSign(config).then(sign_data => {
        if (sign_data.res_code == 1) {
          const formData = new FormData();
          formData.append("key", sign_data.msg.filename);
          formData.append("OSSAccessKeyId", sign_data.msg.accessKeyID);
          formData.append("success_action_status", "200");
          formData.append("signature", sign_data.msg.sign);
          formData.append("policy", sign_data.msg.policyBase64);
          formData.append("file", file);
          uploadToAliyun(ossMvHost.oss, formData, event => {
            this.uploadPercent = parseInt((event.loaded / event.total) * 100);
          }).then(res => {
            if (res.status == 200) {
              if (index) {
                this.sentence[index - 1].sound =
                  ossMvHost.cdn + sign_data.msg.filename;
                this.sentence[index - 1].uploadname = file.name;
              } else {
                this.loadvoice = ossMvHost.cdn + sign_data.msg.filename;
                this.isupload = file.name;
              }
            }
            this.voiceUploading = false;
          });
        }
      });
      return false;
    },
    // 阿里tts
    handleGetAliTts(item){
      wordsingleApi.aliTts({
        text:item.sentence
      }).then(res=>{
        if(res.res_code === 1){
          item.sound = res.data
        }else{
          this.$Message.error("例句过短（5-300字符）或获取出错")
        }
      })
    }
  }
};
</script>

<style lang="less" scoped>
.blocktitle {
  text-align: center;
}
.blocks {
  display: flex;
  align-items: center;
  width: 10rem;
  margin: 0 auto;
  p {
    margin-left: 0.5rem;
  }
}

.bottom_block {
  .bottom_block_title {
    margin-top: 2rem;
    // font-size: 18px;
    color: #363e4f;
    margin-bottom: 0.5rem;
  }
  .bottom_end {
    width: 48rem;
    min-height: 10rem;
    margin: 0 auto;
    border: 1px solid rgb(181, 181, 181);
    p {
      margin-top: 0.2rem;
      margin-left: 1rem;
    }
  }
}
.interpretation_single {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.prepresition {
  // position: relative;
  display: flex;
  align-items: center;
}
.iconclose {
  // position: absolute;
  // right: 10px;
  // top: 6px;
  color: red;
  cursor: pointer;
  margin-left: 10px;
  margin-right: 10px;
}
</style>
