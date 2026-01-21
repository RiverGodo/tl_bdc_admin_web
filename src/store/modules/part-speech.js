import { getPartSpeech } from "@/api/wordsingle"
export default {
  state: {
    speechList:[]
  },
  getters: {},
  mutations: {
    setTypeList(state,data) {
      console.log(data);
      
      state.speechList = data
    }
  },
  actions: {
    getResourceTypeList ({ commit }) {
        getPartSpeech().then(res=>{
          commit("setTypeList",res.data)
        })
    }
  },
}
