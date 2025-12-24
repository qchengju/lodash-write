import { $Q } from 'shared';

// 测试chunk函数

console.log($Q.chunk([1, 2, 3, 4, 5, 6, 7], 3));
console.log($Q.chunk(['a', 'b', 'c', 'd', 'e', 'f', 'g'], 2));
