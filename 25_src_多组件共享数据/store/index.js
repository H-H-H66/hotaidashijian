

import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)
const CountAbout={
    namespaced:true,
actions:{
    jishu(context,value){
        if(context.state.count%2!==0){
            context.commit("JISHU",value)
        }
    },
    addwait(context,value){
        setTimeout(()=>{
        context.commit("ADDWAIT",value)
        },500)
    }
},
  mutations:{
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
    },
 },
state:{
     count:0,
      school:"北京大学",
      subject:"计算机科学与技术",
 },
 getters:{
    bigsum(state){
        return state.count*10
    }
 }


}
 
const PersonsAbout={
    
    namespaced:true,
    actions:{},
    mutations:{
         ADDPERSON(state,value){
        state.personslist.push(value)
    }
    },
    state:{
        personslist:[
        {id:"001",name:"张三"}
    ]
    }
}
export default new Vuex.Store({
   modules:{
     CountAbout,
     PersonsAbout
   }
})