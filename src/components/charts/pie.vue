<template>
  <div ref="dom" class="charts chart-pie"></div>
</template>

<script>
import echarts from "echarts";
import tdTheme from "./theme.json";
import { on, off } from "@/libs/tools";
echarts.registerTheme("tdTheme", tdTheme);
export default {
  name: "ChartPie",
  props: {
    value: Array,
    text: String,
    sumPrice: Number
  },
  data() {
    return {
      dom: null
    };
  },
  methods: {
    resize() {
      this.dom.resize();
    }
  },
  watch: {
    value() {
      this.$nextTick(() => {
        var i = 0;
        var data = this.value;
        let legend = this.value.map(_ => _.name);
        let option = {
          height: 150,
          title: {
            x: "center"
          },
          tooltip: {
            trigger: "item",
            formatter: params => {
              return (
                params.data.name +
                " : " +
                params.data.value +
                " (" +
                params.data.precent +
                "%)"
              );
            }
          },
          series: [
            {
              type: "pie",
              markArea: {
                silent: true
              },
              labelLine: {
                normal: {
                  show: false
                }
              },
              label: {
                show: true,
                color: "#fff",
                position: "inside",
                formatter: params => {
                  return "{gray| 总收入(万元)\n}{green|  "+this.sumPrice+"}";
                },
                rich: {
                  gray: {
                    color: "#8c8c8c",
                    fontWeight: "bold",
                    fontSize: 16
                  },
                  green: {
                    color: "black",
                    lineHeight: 30,
                    fontWeight: "bold",
                    fontSize: 18
                  }
                }
              },
              radius: ["0%", "0%"],
              center: ["50%", "60%"],
              data: [{ value: 2121, name: "总收入" }]
            },
            {
              type: "pie",
              label: {
                normal: {
                  show: false
                }
              },
              labelLine: {
                normal: {
                  show: false
                }
              },
              radius: ["50%", "70%"],
              center: ["50%", "60%"],
              data: data,
              itemStyle: {
                normal: {
                  label: {
                    show: false
                  },
                  labelLine: {
                    show: false
                  },
                  //自定义颜色数组
                  color: function() {
                    return data[i++].color;
                  }
                }
              }
            }
          ]
        };
        this.dom = echarts.init(this.$refs.dom, "tdTheme");
        this.dom.setOption(option);
        on(window, "resize", this.resize);
      });
    }
  },
  mounted() {},
  beforeDestroy() {
    off(window, "resize", this.resize);
  }
};
</script>
