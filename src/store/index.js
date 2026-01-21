import Vue from 'vue';
import Vuex from 'vuex';

import app from './modules/app';
import user from './modules/user';

import deArticle from './modules/daily-english/article';
import deCategory from './modules/daily-english/category';
import deBanner from './modules/daily-english/banner';
import deQuestion from './modules/daily-english/question';
import deModalQuestion from './modules/daily-english/question-modal';
import deExam from './modules/daily-english/exam';
import deExamModal from './modules/daily-english/exam-modal';
// 兑换码
import codeCategory from './modules/code-category';

//单词词性
import partSpeech from './modules/part-speech';

import product from './modules/sign-up/product'
Vue.use(Vuex);

const store = new Vuex.Store({
    mutations: {
        //
    },
    actions: {

    },
    modules: {
        app,
        user,
        deArticle,
        deCategory,
        deBanner,
        deQuestion,
        deModalQuestion,
        deExam,
        deExamModal,
        codeCategory,
        product,
        partSpeech
    }
});

export default store;