'use strict';

import api from './config'

// 根据所有图书
export function getBooks(payload) {
  return api.get('books', {
    params: payload
  });
}
//获取增值服务列表
export function getValueAddedList(payload) {
  return api.get('book/appreciations', {
    params: payload
  });
}
//绑定增值服务
export function bindValueAdded(payload) {
  return api.post(`book/appreciation`, payload);
}
//更新增值服务
export function deleteValueAdded(id, payload = {}) {
  return api.put(`book/appreciation/${id}`, payload);
}

// 获取用户正版验证图书列表
export function getUserBookverifyList(payload = {}) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  params.page_index -=1
  return api.post(`book/getUserBookverifyList`, params);
}