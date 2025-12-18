var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var JWT = require("./util/JWT")  // 引入token方法文件
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var bigdataRouter = require('./routes/bigdata');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));



// 设置中间件验证token(在所有的中间件之前,不放行后续接口无法响应！！！！！)
app.use((req,res,next)=>{
  //如果token有效 next()
  //如果token无效 res.send(401)
if(req.url==="/user/login"){//首先排除登录接口(因为登录接口没有token，还要创建token，所以需要排除)
  console.log('登录接口')
  next()
  return;
}
const token = req.headers["authorization"].split(" ")[1]//取到真正的token
console.log(token,'前端传过来的token')
// token解析
if(token){
  // JWT.verify(token)：这是一个函数调用，JWT 是一个模块，通常用于处理 JSON Web Token。verify 方法用于验证给定的 token 是否有效。
  var payload = JWT.verify(token) //拿到这个token
  console.log(payload,'解析出来的token')
  if(payload){                  //如果token有效 更新过期时间
    // 每一次请求,重新生成新的token
    const newToken = JWT.generate({
      accounts:payload.accounts
    },"1d")
    res.header("Authorization",newToken)
    next()
  }else{                       //如果token无效
    res.status(401).send({errCode:"-1",errorInfo:"token过期"})
  }
}
})

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/bigdata', bigdataRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
module.exports = app;
