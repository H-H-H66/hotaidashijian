export default{
install(Vue){
Vue.filter("myslice",(value)=>{
    return value.slice(0,3)
})
Vue.directive("focus",{
    bind(element,binding){
        element.value=binding.value
    },
    inserted(element){
        element.focus()
    },
    update(element,binding){
        element.value=binding.value
    }
})
Vue.mixin({
    data(){
        return{
        name:"我是mixin"
        }
    }
})
Vue.prototype.hello=()=>{
    console.log("hello")
}
}
}
