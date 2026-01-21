'use strict';

import api from './config'

//获取测评列表
export function getEvalutionRecordList(payload) {
  if (payload.page_index > 0) {
    payload.page_index -= 1
  }
  return api.get('evalution/answerPapers', {
    params: payload
  });
}
// 删除测评

export function delUserEvalution(payload) {
  return api.post('evalution/delUserEvalution', payload);
}