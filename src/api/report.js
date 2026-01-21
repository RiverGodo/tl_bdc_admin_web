'use strict';

import api from './config'

//获取报告列表
export function getReportList(payload) {
  return api.get('report', {
    params: payload
  });
}
// 获取方案答题记录
export function getAnswerPapers(payload) {
  return api.get('scheme/answerPapers', {
    params: payload
  });
}
// 获取方案或者测评答题记录详情
export function getAnswerList(payload) {
  return api.post('scheme/getAnswerList', payload);
}