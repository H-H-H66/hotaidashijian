import VueRouter from 'vue-router'
import About from "../pages/About.vue"
import Home from "../pages/Home.vue"
import News from "../pages/News.vue"
import Message from "../pages/Message.vue"
import Detail from "../pages/Detail.vue"
const router = new VueRouter({
    routes:[
        {

            name:"guanyu",
            path:"/about",
            component:About,
            meta:{isAuth:true,title:"关于"}
        },
        {
            name:"zhuye",
            path:"/home",
            component:Home,
            meta:{title:"主页"},
            children:[
                {
                    name:"xinwen",
                    path:"news",
                    component:News,
                    meta:{isAuth:true,title:"新闻中心"},
                //     beforeEnter(to,from,next){
                //         if(to.meta.isAuth){
                //             if(localStorage.getItem("name")==="atguigu"){
                //                 next()
                //             }else{ 
                //                 alert("请先登录")
                //             }
                //     }
                // }
                },
                {
                    name:"xiaoxi",
                    path:"message",
                    component:Message,
                    meta:{isAuth:true,title:"消息中心"},
                    children:[
                        {
                        name:"xiangqing",
                        // path:"detail/:id/:title",
                        path:"detail",
                        component:Detail,
                        meta:{title:"详情页"},

                        //第一种写法：props值为对象，
                        // 该对象中所有的key-value的组合最终都会
                        // 通过props传给Detail组件
                        // props:{a:1,b:2}

                        //第二种写法：props值为true，
                       //props:true

                        //第三种写法：props值为函数，
                        // 函数返回一个对象，该对象中所有的key-value的组合最终都会
                        // 通过props传给Detail组件
                        
                        props($route){
                            return {
                                id:$route.query.id,
                                title:$route.query.title
                            }
                        }



                    }
                ]
                }
            ]
        }
    ]
})
//全局前置路由守卫,初始化时执行和每次切换前执行
// router.beforeEach((to,from,next)=>{
//    if(to.meta.isAuth){
//      if(localStorage.getItem("name")==="atguigu"){
//          next()
//      }else{
//         alert("请先登录")
//      }
//    }else{
//        next()
//    }
    
// })
//全局后置路由守卫,初始化时执行，每次切换后执行
router.afterEach((to)=>{
  document.title=to.meta.title || "硅谷创新创业学院"
})
export default router

