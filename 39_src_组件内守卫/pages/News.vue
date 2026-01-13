<template>
    <ul>
        <h4 :style="opacity">我要学习Vue</h4>
    <li>
        news001
       <input type="text">
    </li>
    <li>news002
        <input type="text">
    </li>
    <li>news003
        <input type="text">
    </li>
</ul>
</template>

<script>
export default {
name: 'News',
data() {
    return {
        opacity:{
            opacity:1
        }
    }
},
// mounted(){
//    this.tiemr= setInterval(() => {
//         this.opacity.opacity-=0.1;
//     if(this.opacity.opacity<=0){
//         this.opacity.opacity=1;
//         console.log('opacity=1');
//     }
//     },200)
// },
// beforeDestroy(){
//  clearInterval(this.tiemr);
// }

activated(){
    this.tiemr= setInterval(() => {
        this.opacity.opacity-=0.1;
    if(this.opacity.opacity<=0){
        this.opacity.opacity=1;
        console.log('opacity=1');
    }
    },200)
},
deactivated(){
    clearInterval(this.tiemr);
}
}
</script>

<style>

</style>