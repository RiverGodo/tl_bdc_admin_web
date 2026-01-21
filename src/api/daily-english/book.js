'use strict';

import api from '../config'
// 获取资源列表
export function getApplets(argv) {
  return api.get('book/applets',argv);
}
