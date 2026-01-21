'use strict';

import api from './config'

//获取后台用户列表
export function getToolUserList(params) {
    console.log(params,"1");
    
    let payload = {
        role_arr: params.role_arr,
        page_index:params.page_index,
        page_size:params.page_size,
        page_size_opts:params.page_size_opts
    }
    return api.post('v1/user/userList', payload)
}

//重设密码
export function resetPassword(params) {
    let payload = {
        old_pwd: params.old_pwd,
        password: params.password
    }
    return api.post('tool_user/resetPassword', payload)
}

//修改指定用户密码
export function setToolUserPassword(params) {
    let payload = {
        user_id: params.user_id,
        password: params.password
    }
    return api.post('v1/user/setUserPassword', payload)
}

//设置后台用户权限

export function setToolUserRole(params) {
    let payload = {
        user_id: params.user_id,
        role_arr: params.role_arr
    }
    return api.post('v1/user/setUserRole', payload)
}

//添加后台用户

export function addToolUser(params) {
    let payload = {
        username: params.username,
        realname: params.realname,
        password: params.password,
        role_arr: params.role_arr
    }
    return api.post('v1/user/addUser', payload)
}

//设置用户信息
export function updateToolUserInfo(params) {
    let payload = {
        user_id: params.user_id,
        username: params.username,
        realname: params.realname
    }
    return api.post('v1/user/updateUserInfo', payload)
}

//删除后台用户
export function deleteToolUser(params) {
    let payload = {
        user_id: params
    }
    return api.post('v1/user/deleteToolUser', payload)
}

//获取基础用户信息列表 
export function getBaseUserList(params) {
    let payload = {
        page_index: params.page_index - 1,
        page_size: params.page_size,
        nickname: params.nickname,
        phone: params.phone,
        user_id: params.user_id,
    }
    params.start_time && (payload = { ...payload,
        ...{
            start_time: params.start_time,
            end_time: params.end_time
        }
    })
    return api.post('tool_user/getBaseUserList', payload)
}

//获取图书增值用户信息列表 
export function getBoobExUserList(params) {
    let payload = {
        page_index: params.page_index - 1,
        page_size: params.page_size,
        nickname: params.nickname,
        phone: params.phone,
        user_id: params.user_id,
    }
    params.start_time && (payload = { ...payload,
        ...{
            start_time: params.start_time,
            end_time: params.end_time
        }
    })
    return api.post('tool_user/getBoobExUserList', payload)
}

//获取每日英语用户信息列表

export function getEveryDayEngUserList(params) {
    let payload = {
        page_index: params.page_index,
        page_size: params.page_size,
        nickname: params.nickname
    }
    params.sex && (payload = { ...payload,
        ...{
            sex:params.sex
        }
    })
    params.grade_id && (payload = { ...payload,
        ...{
            grade_id:params.grade_id
        }
    })
    params.level && (payload = { ...payload,
        ...{
            level:params.level
        }
    })
    params.start_time && (payload = { ...payload,
        ...{
            begin_create_time: params.start_time,
            end_create_time: params.end_time
        }
    })
    return api.post('v1/user/baseUserList', payload)
}

//设置后台用户状态
export function setUserState(params) {
    let payload = {
        user_id: params.user_id,
    }
    return api.post('v1/user/setState', payload)
}

//获取兑换用户列表
export function getExchangedUserList(params) {
    let payload = {
        page_index: params.page_index - 1,
        page_size: params.page_size,
        user_id: params.user_id,
        nickname: params.nickname,
        start_time: params.start_time,
        end_time: params.end_time
    }
    return api.post('tool_user/getExchangedUserList', payload);
}

//获取兑换用户详情
export function getExchangeUserDetail(params) {
    let payload = {
        user_id: params.user_id
    }
    return api.post('tool_user/getExchangeUserDetail', payload);
}