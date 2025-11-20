import { Component } from '@angular/core';

@Component({
  selector: 'app-coding',
  standalone: true,
  imports: [],
  templateUrl: './coding.component.html',
  styleUrl: './coding.component.scss',
})
export class CodingComponent {
  constructor() {
    this.convertArrayToObject([
      { id: 1, name: 'Arjun' },
      { id: 2, name: 'Ravi' },
      { id: 3, name: 'Kumar' },
    ]);
    console.log(this.IntersectionArray([1, 2, 3, 4, 5], [4, 5, 6, 7, 8]));
    console.log(this.RotateArrayLeft([1, 2, 3, 4, 5], 2));
    console.log(this.RotateArrayRight([1, 2, 3, 4, 5], 2));
    console.log(this.findPairWithSum([1, 2, 3, 4, 5, 6], 10));
    console.log(this.FindMissingNumber([1, 2, 4, 5], 5));
    console.log(this.findAllPairs([1, 2, 3,10, 4, 5, 6,7,8], 11));
  }

  factorial(n: number): any {
    if (n <= 2) return n;
    return this.factorial(n - 1) * this.factorial(n - 2);
  }
  PrintNumbers(n: number) {
    if (n === 0) return;
    this.PrintNumbers(n - 1);
    console.log(n);
  }
  RemoveElemntFromArray(arr: any[], elem: any) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] == elem) {
        arr.splice(i, 1);
      }
    }
    return arr;
  }
  AccendingOrder(arr: any[]) {
    // return arr.sort((a,b)=>a-b);
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
    return arr;
  }

  Occurene(str: string) {
    let obj: any = {};
    for (let i = 0; i < str.length; i++) {
      if (obj[str[i]]) {
        obj[str[i]] = obj[str[i]] + 1;
      } else {
        obj[str[i]] = 1;
      }
    }
    return obj;
  }
  Occurence(str: string) {
    let result: any = {};
    for (let i = 0; i < str.length; i++) {
      let char = str[i];
      if (char === ' ') {
        continue;
      }
      if (result[char]) {
        result[char]++;
      } else {
        result[char] = 1;
      }
    }
    return result;
  }
  removeDuplicates(arr: any[]) {
    let uniqueArr: any[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (!uniqueArr.includes(arr[i])) {
        uniqueArr.push(arr[i]);
      }
    }
    arr = uniqueArr;
    return arr;
  }
  MoveZeroes(arr: any[]) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === 0) {
        arr.splice(i, 1);
        arr.push(0);
      }
    }
    return arr;
  }

  convertArrayToObject(arr: any[]): any {
    // Given an array of objects:[{id:1},{id:2},{id:3}]
    // Convert to:{1:{id:1}, 2:{id:2}, 3:{id:3}}
    let result: any = {};
    for (let i = 0; i < arr.length; i++) {
      let obj = arr[i];
      result[obj.id] = { ...arr[i] };
    }
    console.log(result);
  }

  IntersectionArray(arr1: any[], arr2: any[]) {
    // let result:any[]=[];
    // for(let i=0;i<arr1.length;i++){
    //     if(arr2.includes(arr1[i])){
    //         result.push(arr1[i])
    //     }
    //   }
    // return result;
    let set1 = new Set(arr1);
    let intersection = new Set();
    for (let item of arr2) {
      if (set1.has(item)) {
        intersection.add(item);
      }
    }
    return Array.from(intersection);

    // let intersection=new Set(
    //     [...set1].filter(x=>set2.has(x))
    // )
    // return Array.from(intersection);
  }
  UnionArray(arr1: any[], arr2: any[]) {
    let set1 = new Set(arr1);
    let set2 = new Set(arr2);
    let union = new Set([...set1, ...set2]);
    return Array.from(union);
  }
  RotateArrayRight(arr: any[], k: number) {
    k = k % arr.length;
    // let part1=arr.slice(0,arr.length-k);
    // let part2=arr.slice(arr.length-k);
    // return [...part2,...part1];
    return arr.slice(-k).concat(arr.slice(0, -k));
  }
  RotateArrayLeft(arr: any[], k: number) {
    k = k % arr.length;
    // let part1=arr.slice(0,arr.length-k);
    // let part2=arr.slice(arr.length-k);
    // return [...part2,...part1];
    return arr.slice(k).concat(arr.slice(0, k));
  }
  findPairWithSum(arr: any[], targetSum: number) {
    let seen = new Set();
    for (let num of arr) {
      let requiredNum = targetSum - num;
      if (seen.has(requiredNum)) {
        return [num, requiredNum];
      }
      seen.add(num);
    }
    return null;
  }
  findPairWithSumArray(arr: any[], targetSum: number) {
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] + arr[j] === targetSum) {
          return [arr[i], arr[j]];
        }
      }
    }
    return null;
  }
  FindMissingNumber(arr: any[], n: number) {
    let expectedSum = (n * (n + 1)) / 2;
    let actualSum = arr.reduce((acc, curr) => acc + curr, 0);
    return expectedSum - actualSum;
  }
   findAllPairs(arr: number[], target: number) {
  const seen = new Set();
  const pairs: number[][] = [];

  for (let num of arr) {
    let required = target - num;

    if (seen.has(required)) {
      pairs.push([required, num]);
    }

    seen.add(num);
  }

  return pairs;
}

}
