import axios from 'axios';
import Cookies from 'js-cookie';
import {
    Message
} from 'iview';
let ajaxUrl = 'http://api.xuege100.com/bdc_admin/api/';
// let ajaxUrl = 'http://192.168.6.134:7145/bdc_admin_test/api/';
// let ajaxUrl = 'http://192.168.6.50:7145/bdc_admin_test/api/';
console.log(process.env.NODE_ENV,"环境变量1");
// console.log(process.env.WP_APP_VERSION,"环境变量2");

if(process.env.NODE_ENV == 'test'){
  ajaxUrl = 'http://api.xuege100.com/bdc_admin_test/api';
}
// const ajaxUrl = 'http://192.168.6.97:4150/yytfk_admin/api'; //本地'http://192.168.6.76:4524/ol_admin_test/api/'线上'http://api.xingxiao100.com/ol_admin_test/api/'
 //本地'http://192.168.6.76:4524/ol_admin_test/api/'线上'http://api.xingxiao100.com/ol_admin_test/api/'
const CancelToken = axios.CancelToken;
const api = axios.create({
    baseURL: ajaxUrl,
    withCredentials: true,
    timeout: 5000,
});
const pending = [];
const removePending = (config) => { //取消请求操作
    for (const [index, value] of pending.entries()) {
        if (value.u === config.url + '&' + config.method + '&' + config.data) {
            // value.cancel('重复请求被取消');
            pending.splice(index, 1)
        }
    }
}


api.interceptors.request.use(function (config) {
    if(!window.navigator.onLine){
        Message.error('您的网络状况不好，请重新连接')
        return false;
      }
    removePending(config) //执行取消操作
    config.cancelToken = new CancelToken((c => {
        pending.push({
            u: config.url + '&' + config.method + '&' + config.data,
            cancel: c
        })
    }))
    //设置请求默认token
    if (process.env.NODE_ENV == "test") {
        if (Cookies.get('token_test')) {
            if(!config.data){
                config.data={}
            }
            config.data.token = Cookies.get('token_test');
        }
    }else{
        if (Cookies.get('token')) {
            if(!config.data){
                config.data={}
            }
            config.data.token = Cookies.get('token');
        }
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

//返回请求拦截，处理格式和token
api.interceptors.response.use(function (response) {
    removePending(response.config) //执行取消操作
    if (response.status == 200) {
        if (response.data.res_code < -900) {
            //跳转登录
            if (process.env.NODE_ENV == "test") {
                Cookies.remove('yytfkIsLogin_test');
                Cookies.remove('yytfkUserInfo_test');
            }else{
                Cookies.remove('yytfkIsLogin');
                Cookies.remove('yytfkUserInfo');
            }
            localStorage.clear();
            // if (process.env.NODE_ENV == "test") {
            //     window.location.href = "/dev#/login";
            // }else{
            //     window.location.href = "/#/login";
            // }
        }
    }
    return response.data;
}, function (error) {
    if (/timeout/.test(error.toString())) {
        Message.warning('请求超时,重新刷新页面~')
    }
    return Promise.reject(error);
});

export default api;
