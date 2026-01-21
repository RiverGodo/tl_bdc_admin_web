'use strict';

import api from './config'

//获取天利指数
export function getArticleTLIndex(payload) {
  return api.post('v2/tool_everyday_en_question/article/detection', payload);
}