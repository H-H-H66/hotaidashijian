<template>
  <div>
    <button @click="isshow=!isshow">显示/隐藏</button>
    <transition-group appear name="hhh">
       <h1 v-show="isshow" key="1">你好啊</h1>
       <h1 v-show="isshow" key="2">你好啊</h1>
    </transition-group>
   
  </div>
</template>

<script>

export default {
    name: "App",
    data(){
        return{
            isshow:true
        }
    },
    components: {
    },
    
    


}
</script>

<style>
h1{
   background-color: yellow;
}
/* .hhh-enter-active{
   animation: mymove 1s linear;
}
.hhh-leave-active{
   animation: mymove 1s linear reverse;
} */

/* @keyframes mymove {
  from{
    transform: translateX(-100%);
  }
  to{
    transform: translateX(0px);
  }
} */

.hhh-enter{
  transform: translateX(-100%);
  transition: 2s,linear;
}
.hhh-leave-to{
  transform: translateX(-100%);
}
.hhh-enter-active{
  transition: all 1s linear;
}
.hhh-leave-active{
  transition: all 1s linear;
} 
.hhh-enter-to{
  transform: translateX(0px);
}
.hhh-leave{
  transform: translateX(0px);
}

</style>