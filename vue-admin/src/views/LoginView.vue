<template>
    <!-- 添加粒子效果容器 -->
  
    <el-form style="width: 660px;margin: 300px auto;" ref="ruleFormRef" :model="ruleForm" status-icon :rules="rules"
      label-width="120px" class="demo-ruleForm">
      <el-form-item label="Account" prop="username">
        <el-input v-model="ruleForm.username" autocomplete="off" />
      </el-form-item>

      <el-form-item label="Password" prop="password">
        <el-input v-model="ruleForm.password" type="password" autocomplete="off" />
      </el-form-item>

      <el-form-item label="验证码" prop="captcha">
        <div style="display: flex; align-items: center;">
          <el-input v-model="ruleForm.captcha" style="width: 120px; margin-right: 10px;" />
          <div @click="refreshCaptcha" style="cursor: pointer;">
            <img :src="captchaUrl" alt="验证码" style="height: 40px;">
          </div>
        </div>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm(ruleFormRef)">Submit</el-button>
        <el-button @click="resetForm(ruleFormRef)">Reset</el-button>
        <div class="login-text" @click="gotoregister">还没有帐号？去注册！</div>
      </el-form-item>
    </el-form>



</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'//import type 是 TypeScript 的一种优化方式，仅导入类型定义，不会在运行时引入实际的代码，有助于减少打包体积。
import axios from 'axios';// 引入axios
import { useRouter } from 'vue-router' // 修改这里的导入
import { setToken } from '@/utils/token' // 引入 token 管理函数

// 获取路由实例
const router = useRouter()

const ruleFormRef = ref<FormInstance>()
const captchaUrl = ref('')

const ruleForm = reactive({
  password: '',
  username: '',
  captcha: '',
})

const refreshCaptcha = () => {
  captchaUrl.value = `/api/captcha?t=${new Date().getTime()}`
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('submit!')
      axios.post('/nodeapi/user/login', ruleForm)
        .then((res: any) => {
          console.log(res, '返回数据')
          if (res.data.code === 200) {
              console.log('登录成功');
               // 使用 setToken 函数存储 token 到 Cookies
              setToken(res.data.token);
              router.push('/')
              // window.location.href = '/home'; // 替换为你希望跳转的 URL
          } else {
              alert(res.data.message || '登录失败');
          }
        })
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields() //重置改表单
  refreshCaptcha()    //重新获取验证码
}
//在 JavaScript/TypeScript 中，需要先声明函数再使用。//是当前规则对象，value 是字段值，callback 用于返回验证结果
const validateAcco = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('Please input the password again'))
  } else {
    callback()
  }
}
//:rules="rules" 是用于定义表单验证规则的属性。rules 是一个对象，其中的键对应表单字段的 prop 值 ,可以通过 validator 属性定义自定义验证逻辑
const rules = reactive<FormRules<typeof ruleForm>>({
  username: [
    { required: true, message: '帐号是必填项', trigger: 'blur' },
    { validator: validateAcco, trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码是必填项', trigger: 'blur' }
  ],
  captcha: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { min: 4, max: 4, message: '验证码长度必须为4位', trigger: 'blur' }
  ]
})

const gotoregister = () => {
  console.log('注册')
  router.push('/register')
}


onMounted(() => {
  refreshCaptcha()
})

</script>
<style scoped>
.login-text {
  color: #409EFF;
  cursor: pointer;
  transition: color 0.3s ease;
  margin-left: 240px
}

.login-text:hover {
  color: #f56c6c;
  text-decoration: underline;
}
</style>
