export const mixin = {
  data() {
    return {
      evaluationRecordListTableHeader: [
        // {
        //   type: 'selection',
        //   width: 60,
        //   align: 'center'
        // },
        // {
        //   title: '测评ID',
        //   key: 'exercise_id',
        //   width: 80
        // },
        {
          title: '微信昵称',
          key: 'nickname'
        },
        {
          title: '真实姓名',
          key: 'realname'
        },
        {
          title: '测评名称',
          key: 'name'
        },
        {
          title: '当前方案阶段',
          key: 'total_stage_count',
          render: (h, params) => {
            return h('span', {}, `第${params.row.total_stage_count}阶段`)
          }
        },
        {
          title: '性别',
          key: 'sex',
          render: (h, params) => {
            let sex = '未知'
            if (params.row.sex == 1) {
              sex = "男"
            } else if (params.row.sex == 2) {
              sex = "女"
            }
            return h('span', {}, sex)
          }
        },
        {
          title: '联系方式',
          key: 'phone'
        },
        {
          title: '操作',
          key: 'action',
          render: (h, params) => {
            return [h('a', {
              style:{
                'cursor':'pointer'
              },
              on: {
                'click': () => {
                  this.getEvaluationList(params.row)
                }
              }
            }, '查看测评记录'),
            h('a', {
              style:{
                'padding-left':'10px',
                'cursor':'pointer'
              },
              on: {
                'click': () => {
                  this.handleOpenConfirm(params.row)
                }
              }
            }, '删除')]
          }
        }
      ]
    }
  }
}