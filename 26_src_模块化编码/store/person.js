import axios from "axios"
import {nanoid} from "nanoid"
export default {
    namespaced:true,
    actions:{
        addwang(context,value){
           if(value.name.indexOf("王")==0){
            context.commit("ADDPERSON",value)
           }else{
            alert("姓名必须以王开头")
           }
        },
        addpersonserver(context){
            axios.get("https://v.api.aa1.cn/api/yiyan/index.php").then(
                response=>{
                    const obj={id:nanoid(),name:response.data}
                    context.commit("ADDPERSON",obj)
                },
                error=>{
                    console.log(error.message)
                }
            )
        }
    },
    mutations:{
         ADDPERSON(state,value){
        state.personslist.unshift(value)
    }
    },
    state:{
        personslist:[
        {id:"001",name:"张三"}
    ]
    },
    getters:{
        firstname(state){
            return state.personslist[0].name
        }
    }
}