'use strict';

import api from './config'
// 获取方案或者测评答题记录详情
export function getOrderList(payload) {
  let params = JSON.parse(JSON.stringify(payload))
  Object.keys(params).map(key => {
    if(params[key] === ""){
      delete params[key]
    }
  })
  return api.post('v1/order/orderList', params);
}
// 订单添加备注
export function setOrderInfo(payload) {
  return api.post('v1/order/setInfo', payload);
}