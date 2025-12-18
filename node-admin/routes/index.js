var express = require('express');// 引入express
var router = express.Router();// 路由
const mysql = require('mysql2')// 引入mysql2模块  数据库高版本需使用mysql2
const JWT = require('../util/JWT')// 引入jwt模块
// 连接数据库
const connection = mysql.createConnection({
  // host: 'localhost', // 会优先走 IPv6. localhost 可能解析为 IPv6 ::1
  host: '127.0.0.1',// 强制走 IPv4，避免 ::1 连接问题
  user: 'root',
  password: 'mysql007',
  database: 'admin'// 数据库名称
})
// 测试连接
connection.connect((err) => {
  if (err) {
    console.error('连接失败1: ' + err.stack);
    return;
  }
  console.log('连接成功');
})

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });//是用于渲染视图模板的方法，但在前后端分离的项目中，这不是一个合适的响应方式。前端实际上需要的是 JSON 数据。
});
// 获取数据库用户数据
router.get('/user/list', function(req, res, next) {//http://localhost:3000/user/list?page=1&limit=10
  // 获取前端传递过来的参数
  console.log(req.query,'req.query');
  // 获取前端传递过来的参数
  let { page, limit } = req.query
  // 分页查询
  let start = (page - 1) * limit
  let end = page * limit
  // 查询数据库
  connection.query(`SELECT * FROM users LIMIT ${start}, ${end}`, function(err, results, fields) {
    if (err) {
      console.error('查询失败:'+ err.stack);
      return;
    }
    // console.log('查询成功');
    // console.log(results);
    // 返回数据
    res.json({
      code: 200,
      msg: '请求成功',
      data: results
    });
  });
});
// 注册账号接口
router.post('/user/register', function(req, res, next) {
  // 获取前端传递过来的参数
  console.log(req.body, 'req.body');
  // 获取前端传递过来的参数
  let { username, password,email } = req.body
  // 插入数据库 表名users 字段名username,password,email  向数据库插入一条数据
  connection.query(`INSERT INTO users (username, password,email) VALUES ('${username}', '${password}','${email}')`, function(err, results, fields) {
    if (err) {
      console.error('插入失败:'+ err.stack);
      return;
    }
    console.log('插入成功');
    console.log(results);
    // 返回数据
    res.json({
      code: 200,
      msg: '注册成功',
      data: results,
      success:true,
    });
  });
});
//登陆接口
router.post('/user/login', function(req, res, next) {
  let { username, password } = req.body
  
  connection.query(`SELECT * FROM users WHERE username=? AND password=?`, [username, password], function(err, results) {
    if (err) {
      return res.json({
        code: 500,
        msg: '服务器错误',
        success: false
      });
    }

    if (results.length === 0) {
      return res.json({
        code: 200,
        msg: '用户名或密码错误',
        success: false
      });
    }

    // 登录成功，生成 token
    const token = JWT.generate({ accounts: results[0].accounts }, '1d')//将accounts当成一个载荷对象传token 过期时间为7天
    res.header('Authorization', token)
    
    return res.json({
      code: 200,
      msg: '登录成功',
      data: results,
      success: true,
      token: token // 也在响应体中返回 token
    });
  });
});

//删除用户接口
router.delete('/user/delete:id', function(req, res, next) {
  // 获取前端传递过来的参数
  console.log(req,'req.body1');
  const id = req.params.id;
  console.log(id,'id');
    // 参数验证
    if (!id) {
      return res.json({
        code: 400,
        msg: '缺少必要参数 id',
        success: false
      });
    }
  // 使用参数化查询防止 SQL 注入
  connection.query('DELETE FROM users WHERE id = ?', [id], function(err, results) {
    if (err) {
      console.error('删除失败:', err.stack);
      return res.json({
        code: 500,
        msg: '删除失败',
        success: false
      });
    }

    if (results.affectedRows === 0) {
      return res.json({
        code: 404,
        msg: '用户不存在',
        success: false
      });
    }
    // 返回数据
    res.json({
      code: 200,
      msg: '删除成功',
      data: results,
      success:true,
    });
  });
});
//新增用户接口
router.post('/user/add', function(req, res, next) {
  // 获取前端传递过来的参数
  console.log(req.body,'req.body');
  // 获取前端传递过来的参数
  let { username, password,email } = req.body
  // 插入数据库
  connection.query(`INSERT INTO users (username, password,email) VALUES ('${username}', '${password}','${email}')`, function(err, results, fields) {
    if (err) {
      console.error('插入失败:'+ err.stack);
      return;
    }
    console.log('插入成功');
    console.log(results);
    // 返回数据
    res.json({
      code: 200,
      msg: '新增成功',
      data: results,
      success:true,
    });
  });
});
//修改用户接口
router.post('/user/edit', function(req, res, next) {
  // 获取前端传递过来的参数
  console.log(req.body,'req.body');
  // 获取前端传递过来的参数
  let { id,username, password,email } = req.body
  // 修改数据库
  connection.query(`UPDATE users SET username='${username}', password='${password}',email='${email}' WHERE id='${id}'`, function(err, results, fields) {
    if (err) {
      console.error('修改失败:'+ err.stack);
      return;
    }
    console.log('修改成功');
    console.log(results);
    // 返回数据
    res.json({
      code: 200,
      msg: '修改成功',
      data: results,
      success:true,
    });
  });
});

module.exports = router;
