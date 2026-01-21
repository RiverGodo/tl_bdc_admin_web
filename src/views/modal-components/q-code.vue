<template>
  <Modal
    class=" reset-password"
    v-model="showModal"
    :closable="false"
    :mask-closable="false"
    width="375"
  >
    <div style="text-align:center;margin-top: 10px;">
      <span class="label_color">请用微信扫码下方二维码，获取海报</span>
    </div>
    <p class="qcode">
      <img :src="qUrl" alt="扫码二维码，获取海报信息">
    </p>
    <div slot="footer">
      <Button type="info" size="large" class="model_btn" @click="goBack">确定</Button>
    </div>
  </Modal>
</template>
<script>
export default {
  name: "qCode",
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    qUrl: {
      //页面进入类型 1列表 2新增修改
      type: String,
      default: ""
    },
    pageType: {
      //页面进入类型 1列表 2新增修改
      type: Number,
      default: 1
    }
  },
  data() {
    return {
      showModal: false
    };
  },
  watch: {
    isShow: function(value) {
      if (value) {
        this.showModal = true;
      }
    },
    showModal: function(value) {
      if (!value) {
        this.$emit("closeModal");
      }
    }
  },
  methods: {
    goBack() {
      if (this.pageType == 1) {
        this.showModal = false;
      } else {
        this.$router.go(-1);
      }
    }
  }
};
</script>
<style lang="less" scoped>
.qcode {
  width: 300px;
  height: 300px;
  background: #5f5f5f;
  margin: 11px auto;
  img{
    width: 100%;
   height: 100%;
  }
}

</style>
