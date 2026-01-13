<template>
  <div>
     <div class="todo-footer" v-show="todos.length!=0">
        <label>
          <input type="checkbox" :checked="isAll" @click="selectAll"/>
        </label>
        <span>
          <span>已完成:{{count}}</span> / {{todos.length}}
        </span>
        <button class="btn btn-danger" @click="clearAll">清除已完成任务</button>
      </div>
  </div>
</template>

<script>
export default {
  props:["todos","clearData","seleTodo"],
name: "MyFooter",
methods:{
  clearAll(){
   this.clearData()
  },
  selectAll(e){
   this.seleTodo(e.target.checked)
   console.log(e.target.checked)

  }
},
computed:{
  count(){
    let count=0
     this.todos.forEach(todo => {
      if(todo.done==true){
        count++
      }
    })
     return count
  },
  isAll(){
    return this.count===this.todos.length && this.todos.length!=0
  }
    
}
}

</script>

<style scoped>
/*footer*/
.todo-footer {
  height: 40px;
  line-height: 40px;
  padding-left: 6px;
  margin-top: 5px;
}

.todo-footer label {
  display: inline-block;
  margin-right: 20px;
  cursor: pointer;
}

.todo-footer label input {
  position: relative;
  top: -1px;
  vertical-align: middle;
  margin-right: 5px;
}

.todo-footer button {
  float: right;
  margin-top: 5px;
}
</style>