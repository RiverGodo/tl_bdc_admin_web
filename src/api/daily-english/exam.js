'use strict';

import api from '../config'

//获取试卷列表
export function getExerciseList(argv) {
    return api.post('v2/tool_everyday_en_question/getExerciseList',argv);
}

//获取试卷分析
export function getExerciseAnalysis(argv) {
    return api.post('v2/tool_everyday_en_question/getExerciseAnalysis',argv);
}

//添加或修改试卷
export function addOrUpdateExercise(argv) {
    return api.post('v2/tool_everyday_en_question/addOrUpdateExercise',argv);
}
// //添加试卷列表
// export function addExercise(argv) {
//     return api.post('tool_everyday_en_question/addExercise',argv);
// }
// //更新试卷
// export function updateExercise(argv) {
//     return api.post('tool_everyday_en_question/updateExercise',argv);
// }
//获取试卷详情
export function getExerciseDetail(exercise_id) {
    return api.post('v2/tool_everyday_en_question/getExerciseDetail',{
        exercise_id:exercise_id
    });
}
//删除试卷
export function delExercise(exercise_id) {
    return api.post('v2/tool_everyday_en_question/delExercise',{
        exercise_id:exercise_id
    });
}
//添加tag
// export function addTag(tag_content) {
//     return api.post('tool_everyday_en_question/addTag',{
//         tag_content:tag_content
//     });
// }

