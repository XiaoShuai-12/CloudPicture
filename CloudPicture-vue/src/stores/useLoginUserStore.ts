import {  ref, type Ref} from 'vue';
import { defineStore, } from 'pinia';

export const useLoginUserStore = defineStore('loginUser', () => {
    const loginUser: Ref<any,any> = ref<any>({
        userName:'未登录',
    })

    async function fetchLoginUser(){
        //todo 后端还未提供接口
        //const res = await getCurrentUser();
        // if (res.data.code === 0 && res.data.data) {
        //     loginUser.value = res.data.data;
        // }
        setTimeout(()=>{
            loginUser.value = {
                userName:'大学生小帅',
                id:1,
            }
        },3000)
    }

    function setLoginUser(newLoginUser:any){
        loginUser.value = newLoginUser;
    }

    return{
        loginUser,
        fetchLoginUser,
        setLoginUser,
    }
})