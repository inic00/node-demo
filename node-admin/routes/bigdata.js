var express = require('express');
var router = express.Router();

// 生成随机数据的辅助函数
function generateRandomData() {
  const names = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十'];
  const departments = ['技术部', '销售部', '市场部', '人事部', '财务部', '运营部'];
  const positions = ['经理', '主管', '专员', '助理', '总监'];
  const skills = ['JavaScript', 'Python', 'Java', 'React', 'Vue', 'Angular', 'Node.js', 'MySQL', 'MongoDB'];
  
  const data = [];
  
  for (let i = 1; i <= 100; i++) {
    // 随机生成年龄 (20-60岁)
    const age = Math.floor(Math.random() * 41) + 20;
    
    // 随机生成入职日期 (最近5年内)
    const joinDate = new Date();
    joinDate.setDate(joinDate.getDate() - Math.floor(Math.random() * 1825)); // 5年内的随机日期
    
    // 随机生成薪资 (5000-50000)
    const salary = Math.floor(Math.random() * 45001) + 5000;
    
    // 随机选择技能 (1-3个)
    const selectedSkills = [];
    const skillCount = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < skillCount; j++) {
      const randomSkill = skills[Math.floor(Math.random() * skills.length)];
      if (!selectedSkills.includes(randomSkill)) {
        selectedSkills.push(randomSkill);
      }
    }
    
    data.push({
      id: i,
      name: names[Math.floor(Math.random() * names.length)] + (Math.random() > 0.7 ? '-' + (Math.floor(Math.random() * 10) + 1) : ''),
      age: age,
      department: departments[Math.floor(Math.random() * departments.length)],
      position: positions[Math.floor(Math.random() * positions.length)],
      joinDate: joinDate.toISOString().split('T')[0], // 格式化为 YYYY-MM-DD
      salary: salary,
      skills: selectedSkills,
      performance: (Math.random() * 4 + 1).toFixed(1), // 绩效评分 1.0-5.0
      email: `employee${i}@company.com`,
      phone: `1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      isActive: Math.random() > 0.1 // 90%概率为活跃员工
    });
  }
  
  return data;
}

/* GET 100条假数据 */
router.get('/fake-data', function(req, res, next) {
  try {
    const fakeData = generateRandomData();
    res.json({
      code: 200,
      message: '成功获取假数据',
      data: fakeData,
      total: fakeData.length
    });
  } catch (error) {
    res.status(500).json({
      code: 500,
      message: '生成假数据失败',
      error: error.message
    });
  }
});

module.exports = router;
