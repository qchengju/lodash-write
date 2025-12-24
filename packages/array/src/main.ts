import { $Q } from 'shared';

// 注释分片函数
const chunk: <T = any>(array: T[], size: number) => T[][] = <T = any>(array: T[], size: number) => {
    const result: T[][] = [];
    if (!array.length || size <= 0) {
        return [];
    }
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
};
$Q.chunk = chunk;
