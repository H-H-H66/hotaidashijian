<template>
  <li>
          <label>
            <input type="checkbox"  :checked="todos.done" @click="clearkg(todos.id)"/>
            <span>{{todos.title}}</span>
          </label>
          <button class="btn btn-danger" style="display" @click="deletodo(todos.id)">删除</button>
        </li>
</template>

<script>
import pubsub from "pubsub-js"
export default {
name: "MyItem",
methods:{
clearkg(id){
   this.$bus.$emit("kgehh",id)
},
deletodo(id){
  confirm("确定删除该条记录吗？")
  // this.$bus.$emit("deleTodo",id)
  pubsub.publish("deleTodo",id)
},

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
</style>