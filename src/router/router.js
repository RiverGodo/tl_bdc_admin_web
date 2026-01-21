import Main from '@/views/Main.vue';

// 不作为Main组件的子页面展示的页面单独写，如下
export const loginRouter = {
  path: '/login',
  name: 'login',
  meta: {
    title: '天利背单词后台管理',
    requiresAuth: false
  },
  component: resolve => {
    require(['@/views/login.vue'], resolve);
  }
};

export const page404 = {
  path: '/*',
  name: 'error-404',
  meta: {
    title: '404-页面不存在',
    requiresAuth: false
  },
  component: resolve => {
    require(['@/views/error-page/404.vue'], resolve);
  }
};

export const page403 = {
  path: '/403',
  meta: {
    title: '403-权限不足',
    requiresAuth: false
  },
  name: 'error-403',
  component: resolve => {
    require(['@//views/error-page/403.vue'], resolve);
  }
};

export const page500 = {
  path: '/500',
  meta: {
    title: '500-服务端错误',
    requiresAuth: false
  },
  name: 'error-500',
  component: resolve => {
    require(['@/views/error-page/500.vue'], resolve);
  }
};

// 作为Main组件的子页面展示但是不在左侧菜单显示的路由写在otherRouter里
export const otherRouter = {
  path: '/',
  name: 'otherRouter',
  component: Main,
  children: [{
      path: 'home',
      meta: {
        requiresAuth: true,
        title: '默认主页',
      },
      title: {
        i18n: 'home'
      },
      name: 'home_index',
      component: resolve => {
        require(['@/views/home/home.vue'], resolve);
      }
    },
    {
      path: '/wordbaseManage/wordbases/addWordbase',
      meta: {
        requiresAuth: true,
        access: 3,
        title: '添加词书',
      },
      name: 'addWordbase',
      title: '添加词书',
      component: resolve => {
        require(['@/views/wordbase-manage/add-wordbase.vue'],
          resolve);
      }
    },
    {
      path: '/wordbaseManage/wordbases/updateWordbase',
      meta: {
        requiresAuth: true,
        access: 3,
        title: '修改词书',
      },
      name: 'updateWordbase',
      title: '修改词书',
      component: resolve => {
        require(['@/views/wordbase-manage/update-wordbase.vue'],
          resolve);
      }
    },
    {
      path: '/wordbaseManage/wordbases/wordbase-word-list',
      meta: {
        requiresAuth: true,
        access: 3,
        title: '词汇管理',
      },
      name: 'wordbaseWordList',
      title: '词汇管理',
      component: resolve => {
        require(['@/views/wordbase-manage/wordbase-word-list.vue'],
          resolve);
      }
    },
    {
      path: '/wordbaseManage/wordbases/wordbase-chapter-word-list',
      meta: {
        requiresAuth: true,
        access: 3,
        title: '词汇管理',
      },
      name: 'wordbaseChapterWordList',
      title: '词汇管理',
      component: resolve => {
        require(['@/views/wordbase-manage/wordbase-chapter-word-list.vue'],
          resolve);
      }
    },
    // {
    //   path: '/contentManage/CategoryArticleList/:c_id',
    //   meta: {
    //     requiresAuth: true,
    //     access: 3,
    //     title: '专栏内容文章列表',
    //   },
    //   name: 'DECategoryArticleList',
    //   title: '专栏内容文章列表',
    //   component: resolve => {
    //     require(['@/views/daily-english/article-list.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/contentManage/AddArticle/:type',
    //   meta: {
    //     requiresAuth: true,
    //     title: '创建文章',
    //     access: 3
    //   },
    //   name: 'DEAddArticle',
    //   title: '创建文章',
    //   component: resolve => {
    //     require(['@/views/daily-english/add-article.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/contentManage/AddCategory',
    //   meta: {
    //     requiresAuth: true,
    //     title: '创建专栏',
    //     access: 3
    //   },
    //   name: 'DEAddCategory',
    //   title: '创建专栏',
    //   component: resolve => {
    //     require(['@/views/daily-english/add-category.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/marketingManage/AddBanner',
    //   meta: {
    //     requiresAuth: true,
    //     title: '创建广告',
    //     access: 5
    //   },
    //   name: 'DEAddBanner',
    //   title: '创建广告',
    //   component: resolve => {
    //     require(['@/views/daily-english/add-banner.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/questionBankManage/AddExam',
    //   meta: {
    //     requiresAuth: true,
    //     title: '创建试卷',
    //     access: 4
    //   },
    //   name: 'DEAddExam',
    //   title: '创建试卷',
    //   component: resolve => {
    //     require(['@/views/daily-english/add-exam.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/questionBankManage/ExamAnalysis',
    //   meta: {
    //     requiresAuth: true,
    //     title: '试卷分析',
    //     access: 4
    //   },
    //   name: 'AnalysisExam',
    //   title: '试卷分析',
    //   component: resolve => {
    //     require(['@/views/daily-english/exam-analysis.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/questionBankManage/AddQuestion',
    //   meta: {
    //     requiresAuth: true,
    //     title: '创建试题',
    //     access: 4
    //   },
    //   name: 'DEAddQuestion',
    //   title: '创建试题',
    //   component: resolve => {
    //     require(['@/views/daily-english/add-question.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/contentManage/CategoryDetail/:cid',
    //   meta: {
    //     requiresAuth: true,
    //     title: '专栏详情',
    //     access: 3
    //   },
    //   name: 'DECategoryDetail',
    //   title: '专栏详情',
    //   component: resolve => {
    //     require(['@/views/daily-english/category-detail.vue'],
    //       resolve);
    //   }
    // }, {
    //   path: '/Verification/AddVerification',
    //   meta: {
    //     requiresAuth: true,
    //     title: '生成兑换码',
    //     access: 5
    //   },
    //   name: 'AddVerification',
    //   title: '生成兑换码',
    //   component: resolve => {
    //     require(['@/views/settings/add-verification.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/Verification/CheckVerification',
    //   meta: {
    //     requiresAuth: true,
    //     title: '查看兑换码',
    //     access: 5
    //   },
    //   name: 'CheckVerification',
    //   title: '查看兑换码',
    //   component: resolve => {
    //     require(['@/views/settings/add-verification.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/Verification/usedCodeList',
    //   meta: {
    //     requiresAuth: true,
    //     title: '查看使用记录',
    //     access: 5
    //   },
    //   name: 'usedCodeList',
    //   title: '查看使用记录',
    //   component: resolve => {
    //     require(['@/views/settings/used-code-list.vue'],
    //       resolve);
    //   }
    // },
    // {
    //   path: '/value_added_manage/set_value_added/:bookId',
    //   meta: {
    //     requiresAuth: true,
    //     title: '增值设置',
    //     access: 71
    //   },
    //   access: 71,
    //   title: '增值设置',
    //   name: 'setValueAdded',
    //   component: resolve => {
    //     require(['@/views/value-added-manage/book-value-added-list.vue'],
    //       resolve);
    //   }
    // }
  ]
};

// 作为Main组件的子页面展示并且在左侧菜单显示的路由写在appRouter里
export const appRouter = [
  {
    path: '/UserManage',
    icon: 'ios-paper',
    title: '用户管理',
    access: 2,
    name: 'UserManage',
    component: Main,
    children: [
      {
        path: 'FrontEndUserList',
        meta: {
          requiresAuth: true,
          access: 22,
          title: '前端用户列表'
        },
        access: 22,
        title: '前端用户列表',
        name: 'front_end_user_list',
        component: resolve => {
          require(['@/views/user/front-end-user-list.vue'], resolve)
        }
      },
      {
        path: 'ToolUserList',
        meta: {
          requiresAuth: true,
          access: 21,
          title: '后台用户列表'
        },
        access: 21,
        title: '后台用户列表',
        name: 'tool_user_list',
        component: resolve => {
          require(['@/views/user/tool-user-list.vue'], resolve);
        }
      }
    ]
  },
  {
    path: '/wordbaseManage',
    icon: 'ios-paper',
    title: '词库管理',
    access: 3,
    name: "wordbaseManage",
    component: Main,
    children: [{
        path: 'wordbases',
        meta: {
          requiresAuth: true,
          title: '词书列表',
          access: 31
        },
        access: 31,
        name: 'wordbases',
        title: '词书列表',
        component: resolve => {
          require(['@/views/wordbase-manage/wordbase-list.vue'],
            resolve);
        }
      },
      {
        path: 'wordsingle',
        meta: {
          requiresAuth: true,
          title: '词汇列表',
          access: 32
        },
        access: 32,
        name: 'wordsingle',
        title: '词汇列表',
        component: resolve => {
          require(['@/views/wordsingle-manage/wordsingle-list.vue'],
            resolve);
        }
      },
  //     {
  //       path: 'CategoryManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '专栏管理',
  //         access: 32
  //       },
  //       access: 32,
  //       name: 'DECategoryManage',
  //       title: '专栏管理',
  //       component: resolve => {
  //         require(['@/views/daily-english/category-list.vue'],
  //           resolve);
  //       }
  //     },
  //     {
  //       path: 'CommentManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '评论管理',
  //         access: 33
  //       },
  //       access: 33,
  //       name: 'DECommentManage',
  //       title: '评论管理',
  //       component: resolve => {
  //         require(['@/views/daily-english/comment-list.vue'],
  //           resolve);
  //       }
  //     },
  //     {
  //       path: 'ModuleManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '版块管理',
  //         access: 34
  //       },
  //       access: 34,
  //       name: 'DEModuleManage',
  //       title: '版块管理',
  //       component: resolve => {
  //         require(['@/views/module-manage/module-manage.vue'],
  //           resolve);
  //       }
      // }
    ]
  },
  // {
  //   path: '/questionBankManage',
  //   icon: 'ios-paper',
  //   title: '题库管理',
  //   access: 4,
  //   name: "questionBankManage",
  //   component: Main,
  //   children: [{
  //       path: 'ExamManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '试卷管理',
  //         access: 41
  //       },
  //       access: 41,
  //       name: 'DEExamManage',
  //       title: '试卷管理',
  //       component: resolve => {
  //         require(['@/views/daily-english/exam-list.vue'],
  //           resolve);
  //       }
  //     },
  //     {
  //       path: 'QuestionManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '试题管理',
  //         access: 42
  //       },
  //       access: 42,
  //       name: 'DEQuestionManage',
  //       title: '试题管理',
  //       component: resolve => {
  //         require(['@/views/daily-english/question-list.vue'],
  //           resolve);
  //       }
  //     }, {
  //       path: 'SourceManage',
  //       meta: {
  //         requiresAuth: true,
  //         title: '资源管理',
  //         access: 43
  //       },
  //       access: 43,
  //       name: 'DESourceManage',
  //       title: '资源管理',
  //       component: resolve => {
  //         require(['@/views/daily-english/source-list.vue'],
  //           resolve);
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/evaluation_manage',
  //   icon: 'ios-paper',
  //   title: '测评管理',
  //   access: 6,
  //   name: 'evaluationManage',
  //   component: Main,
  //   children: [{
  //     path: 'evaluation_list',
  //     meta: {
  //       requiresAuth: true,
  //       title: '测评记录',
  //       access: 61
  //     },
  //     access: 61,
  //     title: '测评记录',
  //     name: 'evaluationList',
  //     component: resolve => {
  //       require(['@/views/evaluation-manage/evaluation-list.vue'],
  //         resolve);
  //     }
  //   }]
  // },
  // {
  //   path: '/value_added_manage',
  //   icon: 'ios-paper',
  //   title: '图书管理',
  //   access: 7,
  //   name: 'valueAddedManage',
  //   component: Main,
  //   children: [{
  //     path: 'value_added_book_list',
  //     meta: {
  //       requiresAuth: true,
  //       title: '增值图书列表',
  //       access: 71
  //     },
  //     access: 71,
  //     title: '增值图书列表',
  //     name: 'valueAddedBookList',
  //     component: resolve => {
  //       require(['@/views/value-added-manage/books-list.vue'],
  //         resolve);
  //     }
  //   },{
  //     path: 'verificationList',
  //     meta: {
  //       requiresAuth: true,
  //       title: '正版验证列表',
  //       access: 72
  //     },
  //     access: 72,
  //     title: '正版验证列表',
  //     name: 'verificationList',
  //     component: resolve => {
  //       require(['@/views/value-added-manage/verification-list.vue'],
  //         resolve);
  //     }
  //   }]
  // },
  // {
  //   path: '/marketingManage',
  //   icon: 'ios-paper',
  //   title: '营销管理',
  //   access: 5,
  //   name: 'marketingManage',
  //   component: Main,
  //   children: [{
  //     path: 'BannerManage',
  //     meta: {
  //       requiresAuth: true,
  //       title: '广告管理',
  //       access: 51
  //     },
  //     access: 51,
  //     title: '广告管理',
  //     name: 'DEBannerManage',
  //     component: resolve => {
  //       require(['@/views/daily-english/banner-list.vue'],
  //         resolve);
  //     }
  //   }, {
  //     path: 'Verification',
  //     meta: {
  //       requiresAuth: true,
  //       title: '文章兑换',
  //       access: 52
  //     },
  //     access: 52,
  //     title: '文章兑换',
  //     name: 'Verification',
  //     component: resolve => {
  //       require(['@/views/settings/verification-code.vue'],
  //         resolve);
  //     }
  //   }]
  // },
  {
    path: '/orderManage',
    icon: 'ios-paper',
    title: '订单管理',
    access: 8,
    name: 'orderManage',
    component: Main,
    children: [{
      path: 'orderList',
      meta: {
        requiresAuth: true,
        title: '订单列表',
        access: 81
      },
      access: 81,
      title: '订单列表',
      name: 'orderList',
      component: resolve => {
        require(['@/views/order-manage/order-list.vue'],
          resolve);
      }
    }]
  },
  {
    path: '/teacherManage',
    icon: 'ios-paper',
    title: '教师管理',
    access: 2,
    name: 'teacherManage',
    component: Main,
    children: [
      {
        path: 'teacherApprove',
        meta: {
          requiresAuth: true,
          access: 22,
          title: '教资认证'
        },
        access: 22,
        title: '教资认证',
        name: 'teacher_approve',
        component: resolve => {
          require(['@/views/teacher/teacher-approve.vue'], resolve)
        }
      },
      {
        path: 'teacherList',
        meta: {
          requiresAuth: true,
          access: 21,
          title: '教师列表'
        },
        access: 21,
        title: '教师列表',
        name: 'teacher_list',
        component: resolve => {
          require(['@/views/teacher/teacher-list.vue'], resolve);
        }
      },
      {
        path: 'classList',
        meta: {
          requiresAuth: true,
          access: 21,
          title: '班级列表'
        },
        access: 21,
        title: '班级列表',
        name: 'class_list',
        component: resolve => {
          require(['@/views/teacher/class-list.vue'], resolve);
        }
      }
    ]
  },
];

// 所有上面定义的路由都要写在下面的routers里
export const routers = [
  loginRouter,
  otherRouter,
  ...appRouter,
  page500,
  page403,
  page404
];