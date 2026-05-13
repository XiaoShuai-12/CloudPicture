import { message } from "ant-design-vue";
import axios, { type AxiosInstance } from "axios";

const myAxios:AxiosInstance = axios.create({
    baseURL:"http://localhost:8023",
    timeout:6000,
    withCredentials:true,
});

myAxios.interceptors.request.use( 
    function (config) { 
        return config;
    },
    function (error) { 
        return Promise.reject(error);
    }
);

myAxios.interceptors.response.use(
    function (response) {
        const{data} = response;
        if(data.code === 40100){
            if(
                !response.request.responseURL.includes('user/get/login')&&
                !window.location.pathname.includes('/user/login')
            ){
                message.warning("请先登录");
                window.location.href = '/user/login?redirect=${window.location.href}';
            }
        }
        return response;
    }
);
export default myAxios;