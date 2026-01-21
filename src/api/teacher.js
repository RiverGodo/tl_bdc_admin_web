'use strict';

import api from './config'
// 获取教师列表
export function getTeacherList(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/teacherList', params);
}

// 教师修改
export function teacherUpdate(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/teacherUpdate', params);
}

//教师--资格审核列表
export function examineList(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/examineList', params);
}

//教师--资格审核
export function examineAudit(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/examineAudit', params);
}


//教师--资格删除
export function examineDel(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/examineDel', params);
}


//教师--获取地区
export function getCityList() {
  return api.post('v2/base/getCityList');
}

//教师--教师设置状态
export function teacherSetState(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/teacherSetState', params);
}


// 班级列表
export function classList(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/classList', params);
}
// 更新班级
export function classUpdate(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v2/teacher/classUpdate', params);
}
