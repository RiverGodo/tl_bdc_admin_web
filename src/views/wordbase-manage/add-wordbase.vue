<style lang="less">
.page-content .ivu-tabs-nav .ivu-tabs-tab:hover {
  color: #00a874;
}
.highlight {
  font-style: normal;
  font-weight: bold;
  color: #f00;
}
.rich-editor{
  height: 500px;
}
</style>
<template>
  <div class="page-content">
    <Breadcrumb separator=">">
      <BreadcrumbItem>词库管理</BreadcrumbItem>
      <BreadcrumbItem>词书列表</BreadcrumbItem>
      <BreadcrumbItem>添加词书</BreadcrumbItem>
    </Breadcrumb>
    <Card shadow>
      <div class="top-bar">
        <div class="options">基本信息</div>
        <div class="actions"></div>
      </div>
      <Form
        class="common-form add-article-form"
        ref="addWordbookForm"
        :model="addWordbookForm"
        :rules="ruleValidate"
        label-position="right"
        :label-width="120"
      >
        <FormItem :label="prefixText+'名称'" prop="group_name">
          <Input v-model="addWordbookForm.group_name" placeholder="请输入名称"></Input>
        </FormItem>
         <FormItem :label="prefixText+'学段年级'" prop="groupAndtype">
          <Cascader style="width:120px" :data="schoolStageGradeList"  v-model="addWordbookForm.groupAndtype"></Cascader>
        </FormItem>
        <!-- <FormItem :label="prefixText+'学段'" prop="group_type">
          <Select v-model="addWordbookForm.group_type" placeholder="选择学段" style="width:120px">
            <Option
              v-for="item in schoolStageList"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
        </FormItem>
        <FormItem :label="prefixText+'年级'" prop="type">
          <Select v-model="addWordbookForm.type" placeholder="选择年级" style="width:120px">
            <Option
              v-for="item in schoolGradeList"
              :value="item.value"
              :key="item.value"
            >{{ item.label }}</Option>
          </Select>
        </FormItem> -->
        <FormItem :label="prefixText+'价格'" prop="price">
          <InputNumber
            placeholder="请输入价格"
            :min="0"
            style="width:120px"
            v-model="addWordbookForm.price"
          ></InputNumber>
        </FormItem>
        <FormItem :label="prefixText+'封面'">
          <div class="actions">
            <div
              style="width:204px;height:252px;border:1px solid #eee;float:left;margin-right:20px;over-flow:hidden"
            >
            <img style="width:100%" :src="addWordbookForm.cover_img ? addWordbookForm.cover_img : ''" alt="">
            </div>
            <Upload :before-upload="ResourceUpload" action :format="['jpg','jpeg','png']">
              <Button
                :loading="resourceUploading"
                type="ghost"
                icon="ios-cloud-upload-outline"
              >本地上传文件</Button>
            </Upload>
            <p class="book-img-info">只能上传 jpg , jpeg , png 文件，不超过1M，建议尺寸204*252px</p>
          </div>
        </FormItem>
        <FormItem :label="prefixText+'类型'">
          <RadioGroup v-model="addWordbookForm.mode">
            <Radio v-for="item in stateList" :label="item.state" :key="item.state">{{ item.name }}</Radio>
          </RadioGroup>
        </FormItem>
        <FormItem style="height:600px" :label="prefixText+'详情'" prop="describe">
          <Upload style="display:none" :before-upload="wordbookImgUpload" action="" accept="image/*" :format="['jpg','jpeg','png']">
            <Button id="articleImgUploadBtn" type="ghost" icon="ios-cloud-upload-outline">articleImgUploadBtn</Button>
          </Upload>
          <Spin fix v-if="wordbookImgUploading">
            <Icon type="load-c" size=18 class="demo-spin-icon-load"></Icon>
            <div>上传图片中...</div>
          </Spin>
          <quill-editor
            class="rich-editor"
            id="ql-editor"
            v-model="addWordbookForm.describe"
            ref="myQuillEditor"
            :options="richEditorDef"
          ></quill-editor>
        </FormItem>
      </Form>
      <div style="text-align: center;">
        <Button type="ghost" size="large" @click="goBack">取消返回</Button>
        <Button type="primary" size="large" :loading="addWordbaseLoading" @click="addWordbase('addWordbookForm')">添加词库</Button>
      </div>
    </Card>
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import { quillEditor } from "vue-quill-editor";
import * as wordbaseApi from "@/api/wordbase.js";
import {
  ossSFileHost,
  ossMvHost,
  getOssSign,
  uploadToAliyun
} from "@/api/aliyunOss";
export default {
  name: "addWordbase",
  data() {
    return {
      prefixText: "词书",
      addWordbaseLoading: false,
      resourceUploading: false,
      stateList: [
        {
          state: 1,
          name: "普通词书"
        },
        {
          state: 2,
          name: "章节词书"
        }
      ],
      addWordbookForm: {
        group_name: "",
        groupAndtype:[],
        group_type: -1,
        type: -1,
        price: 0,
        cover_img: "http://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/gaozhongcihuimoren.png",
        mode: 1,
        describe: ""
      },
      ruleValidate: {
        group_name: [
          {
            required: true,
            message: "请填写词书名",
            trigger: "blur"
          }
        ],
        groupAndtype:[
          {
            required: true,
            message: "请选择学段/年级",
            type: "array",
            max: 2,
            min: 2,
            trigger: "change"
          }
        ]
        // group_type: [
        //   {
        //     required: true,
        //     message: "请选择学段",
        //     type: "number",
        //     trigger: "change"
        //   }
        // ],
        // type: [
        //   {
        //     required: true,
        //     message: "请选择年级",
        //     type: "number",
        //     trigger: "change"
        //   }
        // ]
      },
      wordbookImgUploading:false,
      editor:undefined
    };
  },
  components: {
    quillEditor
  },
  computed: {
    ...mapState({
      richEditorDef: state => state.app.richEditorDef, 
      schoolStageGradeList: state => state.app.school_stage_grade_list
    })
  },
  mounted(){
    this.init()
  },
  methods: {
    init(){
      this._bindArticleImgUploadHandler();
    },
    goBack() {
      this.$router.push({
        name:'wordbases'
      })
    },
    addWordbase(name) {
      this.$refs[name].validate(valid => {
        if (valid) {
          this.addWordbookForm.group_type = this.addWordbookForm.groupAndtype[0]
          this.addWordbookForm.type = this.addWordbookForm.groupAndtype[1]
          wordbaseApi.addWordbase(this.addWordbookForm).then(res=>{
            if(res.res_code === 1){
              this.$Message.success("添加成功");
              this.goBack()
            }else{
              this.$Message.error("添加失败");
            }
          })
        } else {
          this.$Message.error("请完善信息");
        }
      });
      
    },
    ResourceUpload(file) {
      if (file.size > 1024 * 1024) {
        this.$Message.warning("请选择小于1M的图片！");
        return;
      }
      var date = new Date();
      date = date.toGMTString();
      let config = {
        content_type: file.type,
        date: date,
        bucket: "tlw-web-static-file",
        dir: "bdc_admin/wordbook_img",
        filename: file.name,
        type: "POST"
      };
      this.resourceUploading = true
      getOssSign(config).then(sign_data => {
        if (sign_data.res_code == 1) {
          const formData = new FormData();
          formData.append("key", sign_data.msg.filename);
          formData.append("OSSAccessKeyId", sign_data.msg.accessKeyID);
          formData.append("success_action_status", "200");
          formData.append("signature", sign_data.msg.sign);
          formData.append("policy", sign_data.msg.policyBase64);
          formData.append("file", file);
          uploadToAliyun(ossSFileHost.oss, formData)
            .then(res => {
              this.resourceUploading = false
              if (res.status == 200) {
                this.$Message.success("上传成功")
                this.addWordbookForm.cover_img = ossSFileHost.cdn + sign_data.msg.filename;
              } else {
                this.$Message.warning(JSON.stringify(res))
              }
            })
            .catch(err => {
              this.resourceUploading = false
              this.$Message.warning(JSON.stringify(err))
            });
        }else{
          this.resourceUploading = false
        }
      }).catch(e=>{
          this.resourceUploading = false
      })
      return
    },
    wordbookImgUpload(file) {
      if (file.size > 1024 * 1024 * 5) {
        this.$Message.warning("请选择小于5M的图片！");
        return;
      }
      var date = new Date();
      date = date.toGMTString();
      let config = {
        content_type: file.type,
        date: date,
        bucket: "tlw-web-static-file",
        dir: "bdc_admin/wordbook_img",
        filename: file.name,
        type: "POST"
      };
      this.wordbookImgUploading = true;
      getOssSign(config).then(sign_data => {
        if (sign_data.res_code == 1) {
          const formData = new FormData();
          formData.append("key", sign_data.msg.filename);
          formData.append("OSSAccessKeyId", sign_data.msg.accessKeyID);
          formData.append("success_action_status", "200");
          formData.append("signature", sign_data.msg.sign);
          formData.append("policy", sign_data.msg.policyBase64);
          formData.append("file", file);
          uploadToAliyun(ossSFileHost.oss, formData)
            .then(res => {
              if (res.status == 200) {
                let tmpImgUrl = ossSFileHost.cdn + sign_data.msg.filename;
                let addRange = this.editor.getSelection();
                this.editor.insertEmbed(
                  addRange !== null ? addRange.index : 0,
                  "image",
                  tmpImgUrl
                );
              } else {
                this.$Message.warning(JSON.stringify(res))
              }
              this.wordbookImgUploading = false;
            })
            .catch(err => {
              this.wordbookImgUploading = false;
              this.$Message.warning(JSON.stringify(err))
            });
        }
      });
      return false;
    },
    _bindArticleImgUploadHandler(){
      this.editor = this.$refs.myQuillEditor.quill
      this.editor.getModule("toolbar").addHandler("image", function (state) {
        if (state) {
          let fileInput = document.getElementById("articleImgUploadBtn");
          fileInput.click(); // 加一个触发事件
        }
      });
    }
  }
};
</script>
