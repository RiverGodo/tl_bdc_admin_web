import api from "./config";
//  词汇列表
export function groupList(payload) {
  return api.post(`v1/word/wordList`, payload);
}
// 词汇列表添加词汇
export function addWordbase(payload) {
  return api.post(`v1/word/addWord`, payload);
}
// 更新词汇信息
export function updateWordbase(payload) {
  return api.post(`v1/word/update`, payload);
}
//新版更新词汇信息
export function updateWord(payload) {
  return api.post(`v2/word/updateWord`, payload);
}
//获取单词详细信息
export function wordDetail(payload) {
  return api.post(`v2/word/wordDetail`, payload);
}
// 获取释义
export function getExplains(payload) {
  return api.post(`v1/word/getExplains`, payload);
}
// 获取释义进度
export function getExplainsProgress(payload) {
  return api.post(`v1/word/getExplainsProgress`, payload);
}
// 词书列表添加词汇
export function addWordgroup(payload) {
  return api.post(`v1/group/addWord`, payload);
}
// 获取查询词组列表
export function getSearchList(payload) {
  return api.post(`v1/group/getSearchList`, payload);
}
// 删除词汇 
export function deleteWordSingle(payload) {
  return api.post(`v1/word/delete`, payload);
}
// 单词词性列表
export function getPartSpeech(payload) {
  return api.post(`v2/base/getPartSpeech`, payload);
}

// 阿里tts
export function aliTts(payload) {
  return api.post(`/v2/base/aliTts`, payload);
}

// // 调整词书上下架
// export function changeState(payload) {
//   return api.post(`v1/group/changeState`, payload);
// }
// //删除词书
// export function deleteWordbase(payload) {
//   return api.post(`v1/group/delete`, payload);
// }
// // 获取词书词汇列表
// export function getWordList(payload) {
//   return api.post(`v1/group/wordList`, payload);
// }
// //删除词书内单词
// export function deleteWord(payload) {
//   return api.post(`v1/group/deleteWord`, payload);
// }
// //词书内单词排序
// export function updateOrderby(payload) {
//   return api.post(`v1/group/updateOrderby`, payload);
// }