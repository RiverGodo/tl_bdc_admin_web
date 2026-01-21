<template>
  <Modal
    class="common-dialog daily-english article-list-modal"
    :footer-hide="true"
    :mask-closable="false"
    v-model="showModal"
    title="选择已有商品"
  >
    <div class="page-content daily-english de-exam-list">
      <Card shadow>
        <div class="top-bar">
          <div class="options">
            <Input v-model="search_option.name" placeholder="请输入商品名称" style="width: 200px"></Input>
            <Select
              v-model="product_type"
              class="margin-left-10"
              style="width:200px"
              @on-change="search(true)"
            >
              <Option :value="-1">请选择商品类型</Option>
              <Option
                v-for="item in articleTypeListSelect"
                v-if="item.type_id>0"
                :value="item.type_id"
                :key="item.type_id"
              >{{ item.name }}</Option>
              <Option :value="100">专栏</Option>
            </Select>
            <Select
              class="margin-left-10"
              v-model="search_option.tag_names"
              style="width:200px"
              multiple
              @on-change="search(true)"
              placeholder="请选择商品标签"
            >
              <Option
                v-for="item in articleTagListDef"
                :value="item.tag_name"
                :key="item.tag_id"
              >{{ item.tag_name }}</Option>
            </Select>

            <Button type="primary" class="btn_search" icon="ios-search" @click="search(true)">查询</Button>
          </div>
        </div>
        <div class="list">
          <Table
            ref="product_list"
            :loading="product_loading"
            :columns="examListDef"
            @on-row-click="productSelect"
            :data="product_list"
          ></Table>
          <div class="bottom-bar">
            <Row class="bottom-bar" type="flex" justify="space-between">
              <Col span="14"></Col>
              <Col span="10" style="text-align:right">
                <Page
                  show-total
                  show-sizer
                  :current="search_option.page_index"
                  :total="product_count"
                  :page-size="search_option.page_size"
                  :page-size-opts="search_option.page_size_opts"
                  @on-page-size-change="pageSizeChange"
                  @on-change="pageIndexChange"
                ></Page>
              </Col>
            </Row>
          </div>
        </div>
      </Card>
    </div>
  </Modal>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";
import { getGoodsList } from "@/api/transaction/commodity";
export default {
  name: "product-list",
  props: {
    isShow: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      showModal: false,
      product_loading: false,
      product_type: -1,
      search_option: {
        name: "",
        type: 0,
        product_type: 0,
        tag_names: [],
        page_index: 1,
        page_size: 10,
        page_size_opts: [10, 20, 50]
      },
      product_list: [],
      product_count: 0,
      examListDef: [
        {
          title: "商品名称",
          key: "name",
          minWidth: 200,
          align: "left"
        },
        {
          title: "商品类型",
          key: "product_type",
          minWidth: 120,
          align: "left",
          render: (h, params) => {
            let type_arr = this.articleTypeListSelect.filter(
              e => e.type_id == params.row.product_type
            );
            return h(
              "span",
              params.row.product_type ? type_arr[0].name : "专栏"
            );
          }
        },
        {
          title: "商品标签",
          key: "tag_names",
          align: "left",
          minWidth: 120,
          render: (h, params) => {
            let str = params.row.tag_names ? params.row.tag_names : "无";
            return h("span", str);
          }
        },
        {
          title: "价格",
          key: "price",
          align: "left",
          minWidth: 120
        },
        {
          title: "月销量",
          key: "month_order_count",
          align: "left",
          minWidth: 120
        },
        {
          title: "总销量",
          key: "total_order_count",
          align: "left",
          minWidth: 120
        }
      ]
    };
  },
  watch: {
    isShow: function(value) {
      if (value) {
        this.showModal = value;
        this.resetSearch();
      }
    },
    showModal: function(value) {
      if (!value) {
        this.$emit("closeModal");
      }
    }
  },
  computed: {
    ...mapState({
      articleTypeListSelect: state => state.deArticle.articleTypeListSelect,
      articleTagListDef: state => state.deArticle.articleTagList,
      commodityCount: state => state.trCommodity.commodityCount
    }),
    ...mapGetters(["stateListSelect", "articleTypeListSelect"])
  },
  mounted() {},
  methods: {
    ...mapActions(["getArticleTagList"]),

    resetSearch() {
      if (this.articleTagListDef.length == 0) {
        this.getArticleTagList();
      }
      this.search_option = {
        name: "",
        type: 0,
        product_type: 0,
        tag_names: [],
        page_index: 1,
        page_size: 10,
        page_size_opts: [10, 20, 50]
      };
      this.search();
    },
    search(init) {
      if (init) {
        this.search_option.page_index = 1;
      }
      if (this.product_type != -1) {
        this.search_option.type = this.product_type == 100 ? 2 : 1;
        this.search_option.product_type =
          this.product_type == 100 ? 0 : this.product_type;
      } else {
        this.search_option.type = 0;
        this.search_option.product_type = 0;
      }

      this.getGoodsLists(this.search_option);
    },
    //选中某一条数据
    productSelect(_row) {
      this.$emit("selectProduct", {
        id: _row.type == 1 ? _row.product_id : _row.package_id,
        type:_row.type,
        name: _row.name
      });
      this.showModal = false
    },
    getGoodsLists(_data) {
      this.product_loading = true;
      getGoodsList(_data)
        .then(res => {
          if (res.res_code == 1) {
            this.product_list = res.data.list;
            this.product_count = res.data.count;
          }
          this.product_loading = false;
        })
        .catch(reason => {
          this.product_loading = false;
          console.error(reason);
        });
    },
    pageIndexChange(page) {
      if (page != this.search_option.page_index) {
        this.search_option.page_index = page;
        this.search();
      }
    },
    pageSizeChange(pageSize) {
      if (pageSize != this.search_option.page_size) {
        this.search_option.page_size = pageSize;
        this.search();
      }
    }
  }
};
</script>