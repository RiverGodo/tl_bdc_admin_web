import api from "./config";
//  词书列表
export function groupList(payload) {
  return api.post(`v1/group/groupList`, payload);
}
// 添加词书
export function addWordbase(payload) {
  return api.post(`v1/group/add`, payload);
}
// 更新词书
export function updateWordbase(payload) {
  return api.post(`v1/group/update`, payload);
}
// 调整词书上下架
export function changeState(payload) {
  return api.post(`v1/group/changeState`, payload);
}
// 检查词书 是否含词 是否有未释义
export function check(payload) {
  return api.post(`v1/group/check`, payload);
}

//删除词书
export function deleteWordbase(payload) {
  return api.post(`v1/group/delete`, payload);
}
// 获取词书词汇列表
export function getWordList(payload) {
  return api.post(`v1/group/wordList`, payload);
}
//删除词书内单词
export function deleteWord(payload) {
  return api.post(`v1/group/deleteWord`, payload);
}
//词书内单词排序
export function updateOrderby(payload) {
  return api.post(`v1/group/updateOrderby`, payload);
}
//词书内章节列表
export function chapterList(payload) {
  return api.post(`v1/group/chapterList`, payload);
}
// 获取章节内词汇
export function chapterWordList(payload) {
  return api.post(`v1/group/chapterWordList`, payload);
}
// 添加新章节 
export function addChapter(payload) {
  return api.post(`v1/group/addChapter`, payload);
}
// 修改章节名称 
export function updateChapter(payload) {
  return api.post(`v1/group/updateChapter`, payload);
}
// 删除章节 
export function deleteChapter(payload) {
  return api.post(`v1/group/deleteChapter`, payload);
}
// 移动章节 
export function moveChapter(payload) {
  return api.post(`v1/group/moveChapter`, payload);
}


