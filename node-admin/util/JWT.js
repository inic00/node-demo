const jsonwebtoken = require("jsonwebtoken")
const secret = "lam"//解密密钥
const JWT = {
    // 生成tokne
    generate(value,exprires){// 加密信息,过期时间
        return jsonwebtoken.sign(value,secret,{expiresIn:exprires})
    },
    // 验证token是否有效
    verify(token){// 判断token
        try{
            return jsonwebtoken.verify(token,secret)// 验证token
        }catch(e){
            return false
        }
    }
}
// const token = JWT.generate({name:"lam"},"10s")// 生成token 10秒后过期
// console.log(JWT.verify(token))

// setTimeout(()=>{
//     console.log(JWT.verify(token))  //11秒打印的时候已经过期
// },11000)

module.exports = JWT