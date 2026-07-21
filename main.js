// 测试1: 数组操作
console.log('=== 数组测试 ===');
var numbers = [1, 2, 3, 4, 5];
var doubled = numbers.map(function(n) {
  return n * 2;
});
console.log('原数组:', numbers);
console.log('翻倍后:', doubled);

// 测试2: 对象操作
console.log('\n=== 对象测试 ===');
var user = {
  name: '张三',
  age: 25,
  hobbies: ['编程', '阅读', '运动']
};
console.log('用户信息:', user);
console.log('用户名:', user.name);

// 测试3: 字符串处理
console.log('\n=== 字符串测试 ===');
var text = 'Hello JavaScript!';
console.log('原字符串:', text);
console.log('大写:', text.toUpperCase());
console.log('长度:', text.length);

// 测试4: 异步操作
console.log('\n=== 异步测试 ===');
function testAsync() {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve('异步操作成功!');
    }, 1000);
  }).then(function(result) {
    console.log(result);
  });
}
testAsync();