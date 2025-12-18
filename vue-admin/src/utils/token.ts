// js-cookie 是一个简单、轻量级的 JavaScript API，用于处理浏览器的 cookies。
// 它提供了一个易于使用的接口，用于创建、读取、删除和修改 cookies，而不需要直接操作 document.cookie。
import Cookies from 'js-cookie';
const TokenKey = 'token' // 定义存储 token 的键名
console.log(TokenKey, 'TokenKey')

export function getToken() {
    return Cookies.get(TokenKey) // 获取存储的 token
}

export function setToken(token: any) {
    console.log(token, 'token') // 打印传入的 token
    return Cookies.set(TokenKey, token) // 设置 token
}

export function removeToken() {
    return Cookies.remove(TokenKey) // 移除 token
}