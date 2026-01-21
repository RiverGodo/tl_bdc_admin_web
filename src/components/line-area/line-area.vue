<template>
  <div>
    <div ref="line" style="height:80px"></div>
  </div>
</template>

<script>
import echarts from "echarts";
import { on, off } from "@/libs/tools";
export default {
  name: "LineArea",
  props: {
    lineData:{
      default:()=>{
        return [0,120,500,120,130,140 ]
      }
    }
  },
  data() {
    return {
      option: {
        width: "125%",
        grid: {
          x: -10
        },
        xAxis: {
          show: false,
          type: "category",
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        },
        yAxis: {
          show: false,
          type: "value"
        },
        series: [
          {
            data: this.lineData,
            type: "line",
            symbol: "none",
            smooth: true,
            itemStyle: {
              normal: {
                lineStyle: {
                  color: "#ffffff"
                }
              }
            },
            areaStyle: {
              color: "#ffffff"
            }
          }
        ]
      }
    };
  },
  computed: {},
  mounted() {
    this.$nextTick(() => {
     //2-45 3-40 4-35 5-30 6-0
      this.option.width = 125+"%"
      // this.option.grid.x = 125+60*(6-this.lineData.length)+"%"
      this.dom = echarts.init(this.$refs.line);
      this.dom.setOption(this.option);
      on(window, "resize", this.resize);
    });
  },
  watch: {},
  methods: {
    resize() {
      this.dom.resize();
    }
  },
  beforeDestroy() {
    off(window, "resize", this.resize);
  }
};
</script>
<style scoped lang="less">
</style>
