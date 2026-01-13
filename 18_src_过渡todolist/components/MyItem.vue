<template>
<transition appear>
<li>
          <label>
            <input type="checkbox"  :checked="todos.done" @click="clearkg(todos.id)"/>
            <span v-show="!todos.isEdit">{{todos.title}}</span>
            <input v-show="todos.isEdit" type="text" :value="todos.title"
            @blur="Blurdata(todos,$event)"
            ref="input">
          </label>
          <button class="btn btn-danger" style="display" @click="deletodo(todos.id)">删除</button>
          <button class="btn btn-Edit" style="display" @click="Editdata(todos)">编辑</button>
        </li>
</transition>
  

</template>

<script>

import pubsub from "pubsub-js"
export default {
name: "MyItem",
data(){
  return{
    isEdit:false
  }
},
methods:{
clearkg(id){
   this.$bus.$emit("kgehh",id)
},
deletodo(id){
  confirm("确定删除该条记录吗？")
  // this.$bus.$emit("deleTodo",id)
  pubsub.publish("deleTodo",id)
},
Editdata(todos){
  if(Object.prototype.hasOwnProperty.call(todos,"isEdit")){
    todos.isEdit = true;
  }else{
 this.$set(todos,"isEdit",true)
  }
  this.$nextTick(()=>{
this.$refs.input.focus()
  })
 
},
Blurdata(todos,e){
     todos.isEdit = false;
  if(e.target.value.trim()==""){
    alert("内容不能为空")
    return
  }
 
  this.$bus.$emit("isEditData",todos.id,e.target.value)


}
},
props:["todos"]
}
</script>

<style scoped>
/*item*/
li {
  list-style: none;
  height: 36px;
  line-height: 36px;
  padding: 0 5px;
  border-bottom: 1px solid #ddd;
}

li label {
  float: left;
  cursor: pointer;
}

li label li input {
  vertical-align: middle;
  margin-right: 6px;
  position: relative;
  top: -1px;
}
li:hover{
  background-color: rgb(172, 90, 106);

}
li:hover button {
  display: block;
}
li button {
  float: right;
  display: none;
  margin-top: 3px;
}

li:before {
  content: initial;
}

li:last-child {
  border-bottom: none;
}
.v-enter-active{
  animation: hhh 0.5s;
}
.v-leave-active{
  animation: hhh 0.5s reverse;
}
@keyframes hhh{
  from{
    transform: translateX(-100%);
  }
  to{
    transform: translateX(0);
  }
}
</style>