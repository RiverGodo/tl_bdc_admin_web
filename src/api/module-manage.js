'use strict';

import api from './config'

// 将文章或专栏添加到精选或者训练营
export function addToModule(payload) {
  return api.post('v2/tool_module/addToModule', payload);
}
// 查询模块列表
export function getModuleList(payload) {
  return api.post('v2/tool_module/getModuleList', payload);
}

// 移除精选/训练营
export function removeModule(payload) {
  return api.post('v2/tool_module/removeModule', payload);
}