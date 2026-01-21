import {
  otherRouter,
  appRouter
} from '@/router/router';
import * as base from '@/api/base';
import Util from '@/libs/util';

import moment from "moment";

const app = {
  state: {
    userInfo: {
      name: "未知",
      role_arr: []
    },
    gradeList: [],
    richEditorDef: { //富文本编辑器配置
      modules: {
        toolbar: [
          ["bold", "italic", "underline", "strike"],
          // ["blockquote", "code-block"],
          [{
            list: "ordered"
          }, {
            list: "bullet"
          }],
          // [{ script: "sub" }, { script: "super" }],
          [{
            indent: "-1"
          }, {
            indent: "+1"
          }],
          // [{ direction: "rtl" }],
          [{
            size: ["small", false, "large", "huge"]
          }],
          // [{ header: [1, 2, 3, 4, 5, 6, false] }],
          // [{ font: [] }],
          [{
            color: []
          }, {
            background: []
          }],
          [{
            align: []
          }],
          ["clean"],
          // ["link", "image", "video"]
          ["image"]
        ]
      },
      placeholder: "请输入详情信息...",
      theme: "snow"
    },
    simpleRichEditorDef: { //简单富文本编辑器
      modules: {
        toolbar: [
          ["bold", "italic", "underline", "strike"],
          [{
            list: "ordered"
          }, {
            indent: "-1"
          }, {
            indent: "+1"
          }],
          ["clean"],
        ]
      },
      placeholder: "请输入详情信息...",
      theme: "snow"
    },
    menuList: [],
    routers: [
      otherRouter,
      ...appRouter
    ],
    school_stage_list: [{
        value: 1,
        label: "初中"
      },
      {
        value: 2,
        label: "高中"
      }
    ],
    school_grade_list: [{
        value: 10,
        label: "中考"
      },
      {
        value: 11,
        label: "初一"
      },
      {
        value: 12,
        label: "初二"
      },
      {
        value: 13,
        label: "初三"
      },
      {
        value: 20,
        label: "高考"
      },
      {
        value: 21,
        label: "高一"
      },
      {
        value: 22,
        label: "高二"
      },
      {
        value: 23,
        label: "高三"
      }
    ],
    school_stage_grade_list:[
      {
        value: 1,
        label: "初中",
        children:[
          {
            value: 10,
            label: "中考"
          },
          {
            value: 11,
            label: "初一"
          },
          {
            value: 12,
            label: "初二"
          },
          {
            value: 13,
            label: "初三"
          }
        ]
      },
      {
        value: 2,
        label: "高中",
        children:[
          {
            value: 20,
            label: "高考"
          },
          {
            value: 21,
            label: "高一"
          },
          {
            value: 22,
            label: "高二"
          },
          {
            value: 23,
            label: "高三"
          }
        ]
      }
    ]
  },
  getters: {
    schoolStageListSelect: state => [{
        value: -1,
        label: "选择学段"
      },
      ...state.school_stage_list
    ],
    schoolGradeListSelect: state => [{
      value: -1,
      label: "选择年级"
    },
    ...state.school_grade_list],
    rolesGroups: state => { //权限设置列表
      let arr = [];
      appRouter.forEach(item => {
        let obj = {
          access: item.access,
          title: item.title,
        };
        if (item.children && item.children.length > 0) {
          obj.children = [];
          item.children.forEach(child => {
            obj.children.push({
              access: child.meta.access,
              title: child.meta.title
            })
          })
        }
        arr.push(obj)
      })
      otherRouter.children.forEach(item => {
        if (item.meta.access && item.meta.access > 100) {
          let access = item.meta.access
          let menu = Math.floor(access / 100)
          arr.forEach(app => {
            if (app.access === menu) {
              app.children.push({
                title: item.meta.title,
                access: access,
                class: 'others'
              })
              app.children.sort((a, b) => a.access + '' > b.access + '')
            }
          })
        }
      })
      return arr;
    }
  },
  actions: {
    getGradeList({
      state,
      commit
  }, payload) {
      commit("setGradeListLoading");
      base.getGradeList()
          .then(res => {
              if (res.res_code == 1) {
                  commit("setGradeList", res.data);
              }
          })
          .catch(reason => {
              console.error(reason)
          })
  },
  },
  mutations: {
    setGradeListLoading(state, data) {
        state.gradeListLoading = true;
    },
    setGradeList(state, data) {
        state.gradeListLoading = false;
        state.gradeList = data;
    },
    setUserInfo(state, data) {
      state.userInfo = {
        ...state.userInfo,
        ...data
      };
    },
    //根据用户权限动态更新左侧列表
    updateMenulist(state) {
      let accessCode = state.userInfo.role_arr; //用户权限列表
      let menuList = [];
      appRouter.forEach((item, index) => {
        if (item.access !== undefined) {
          if (Util.showThisRoute(item.access, accessCode)) {
            if (item.children.length === 1) {
              menuList.push(item);
            } else {
              let len = menuList.push(item);
              let childrenArr = [];
              childrenArr = item.children.filter(child => {
                if (child.access !== undefined) {
                  if (Util.showThisRoute(child.access, accessCode)) {
                    // if (child.access === accessCode) {
                    return child;
                  }
                } else {
                  return child;
                }
              });
              menuList[len - 1].children = childrenArr;
            }
          }
        } else {
          if (item.children.length === 1) {
            menuList.push(item);
          } else {
            let len = menuList.push(item);
            let childrenArr = [];
            childrenArr = item.children.filter(child => {
              if (child.access !== undefined) {
                if (Util.showThisRoute(child.access, accessCode)) {
                  return child;
                }
              } else {
                return child;
              }
            });
            let handledItem = JSON.parse(JSON.stringify(menuList[len - 1]));
            handledItem.children = childrenArr;
            menuList.splice(len - 1, 1, handledItem);
          }
        }
      });

      state.menuList = menuList;
    },
  }
};

export default app;