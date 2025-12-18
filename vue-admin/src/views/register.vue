<template>
  <div class="register-container">
    <el-form ref="registerForm" :model="registerForm" :rules="registerRules" class="register-form" label-width="80px">
      <h3 class="title">注册账号</h3>

      <el-form-item label="账号" prop="username">
        <el-input v-model="registerForm.username" placeholder="请输入账号" auto-complete="off" />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <el-input v-model="registerForm.email" placeholder="请输入邮箱" type="email" auto-complete="off" />
      </el-form-item>

      <el-form-item label="密码" prop="password">
        <el-input v-model="registerForm.password" placeholder="请输入密码" type="password" auto-complete="off" />
      </el-form-item>

      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input v-model="registerForm.confirmPassword" placeholder="请确认密码" type="password" auto-complete="off" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" :loading="loading" @click="handleRegister">注册</el-button>
        <el-button @click="goToLogin">返回登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import axios from 'axios';// 引入axios

export default {
  name: 'Register',
  data() {
    // 验证密码是否一致
    const validateConfirmPassword = (rule, value, callback) => {
      if (value !== this.registerForm.password) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }
    return {
      loading: false,
      registerForm: {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      registerRules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
          { min: 3, message: '账号长度不能小于3位', trigger: 'blur' }
        ],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能小于6位', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请确认密码', trigger: 'blur' },
          { validator: validateConfirmPassword, trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    async handleRegister() {
      // 验证表单是否合法
      // this.$refs.registerForm.validate(async valid => {
      //   if (!valid) {
      //     return;
      //   }
      try {
        this.loading = true;
        const response = await axios.post('/nodeapi/user/register', this.registerForm);
        console.log(response.data,'注册资料');
        if (response.data.code === 200) {
          this.$message.success('注册成功');
          this.$router.push('/login');
        } else {
          this.$message.error(response.data.msg);
        }
      } catch (error) {
        console.error(error);
        this.$message.error('注册失败，请稍后再试');
      } finally {
        this.loading = false;
      }
    }
  },
  goToLogin() {
    this.$router.push('/login')
  }
}

</script>

<style lang="scss" scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f3f3f3;

  .register-form {
    width: 400px;
    padding: 30px;
    background: #fff;
    border-radius: 6px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    .title {
      text-align: center;
      margin-bottom: 30px;
      font-size: 24px;
      color: #333;
    }
  }
}
</style>
