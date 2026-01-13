import Vue from 'vue'
import Vuex from 'vuex'
import CountAbout from "./count"
import PersonsAbout from "./person"
Vue.use(Vuex)
export default new Vuex.Store({
   modules:{
     CountAbout,
     PersonsAbout
   }
})