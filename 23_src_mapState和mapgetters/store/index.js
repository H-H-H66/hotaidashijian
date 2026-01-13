
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const actions={
    // jia(context,value){
    //     context.commit('JIA',value)
    // },
    // jian(context,value){
    //     context.commit("JIAN",value)
    // },
    jishu(context,value){
        if(context.state.count%2!==0){
            context.commit("JISHU",value)
        }
    },
    addwait(context,value){
        setTimeout(()=>{
        context.commit("ADDWAIT",value)
    },1000)
}
}

const mutations={
    JIA(state,value){
        state.count+=value
    },
    JIAN(state,value){
        state.count-=value
    },
    JISHU(state,value){
        state.count+=value
    },
    ADDWAIT(state,value){
        state.count+=value
    }
}

const state={
      count:0,
      school:"北京大学",
      subject:"计算机科学与技术"
}
const getters={
    bigsum(state){
        return state.count*10
    }
}
export default new Vuex.Store({
    actions,
    mutations,
    state,
    getters
})