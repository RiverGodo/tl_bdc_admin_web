<template>
  <div>
    <Modal v-model="showAddEvaluationModal" title="添加测评">
      <Form ref="formValidate" :model="addEvaluationForm" :rules="ruleValidate" :label-width="80">
        <FormItem label="Name" prop="name">
          <Input v-model="addEvaluationForm.name" placeholder="Enter your name"></Input>
        </FormItem>
      </Form>
      <p slot="footer">
        <Button type="ghost" @click="handleReset('formValidate')" style="margin-left: 8px">取消</Button>
        <Button type="primary" @click="handleSubmit('formValidate')">添加</Button>
      </p>
    </Modal>
  </div>
</template>

<script>
import util from "@/libs/util"
export default {
  name: "addEvaluation",
  data() {
    return {
      showAddEvaluationModal: false,
      addEvaluationForm: {
        name: ""
      },
      ruleValidate: {
        name: [
          {
            required: true,
            message: "请填写测评名称",
            trigger: "blur"
          }
        ]
      }
    };
  },
  methods: {
    handleSubmit(name) {
      this.$refs[name].validate(valid => {
        if (valid) {
          this.$Message.success("Success!");
          this.showAddEvaluationModal = false
          this.addEvaluationForm = util.clearObj(this.addEvaluationForm)
        } else {
          this.$Message.error("Fail!");
        }
      });
    },
    handleReset(name) {
      this.$refs[name].resetFields();
      this.showAddEvaluationModal = false
      this.addEvaluationForm = util.clearObj(this.addEvaluationForm)
    }
  }
};
</script>

<style>
</style>