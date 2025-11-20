import { Component, computed, effect, signal } from '@angular/core';
import { DataService } from '../../service/data/data.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor, NgIf, NgStyle } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ReactiveFormsModule,NgFor,NgIf,NgStyle,ChildComponent,NgFor,NgIf],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss',
})
export class ParentComponent {
   count = signal(0);
  mode = signal('light');
users = signal<string[]>(["Arjun", "Ravi"]); // ✔ mutate available
  dynamicForm:any= FormGroup;
  apiData: any[] = [];
    rawHtml = "<p>Hello world</p><p>This is test</p><p>Another para</p>";
    paragraphs: string[] = [];

  constructor(private dataService: DataService,private sanitizer: DomSanitizer) {
     effect(() => {
      console.log("Parent: Count changed:", this.count());
    });

    effect(() => {
      console.log("Parent: Mode changed:", this.mode());
    });

    effect(() => {
      console.log("Parent: User list updated:", this.users());
    });
     this.dataService.GetAllSates().subscribe(res=>{
    console.log(res);
  });
  
    console.log(Array.from('hello'));
    this.loadApiData();
    this.paragraphs=this.rawHtml.split('</p>').filter(p=>p.trim()!=='').map(p=>p+'</p>')
    

  }
  doubleCount = computed(() => this.count() * 2);

 // 4) update()
  // ------------------------
  increment() {
    this.count.update(c => c + 1);
  }

  // ------------------------
  // 5) set()
  // ------------------------
  reset() {
    this.count.set(0);
  }

  // ------------------------
  // 6) mutate()
  // ------------------------
  addUser() {
    // use update to return a new array instead of mutate (mutate is not on WritableSignal)
    this.users.update((list: string[]) => [...list, `User ${list.length + 1}`]);
  }

  toggleMode() {
    this.mode.update(m => m === 'light' ? 'dark' : 'light');
  }

  // ------------------------
  // CHILD → PARENT Communication using signals/effects
  // ------------------------
  childStatus = signal('');

  onChildStatus(newStatus: string) {
    this.childStatus.set(newStatus);
  }
  safe(html: string) {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  loadApiData() {
    // Example API response
    this.apiData = [
      {
        groupName: "personalInfo",
        fields: [
          { name: "fullName", type: "text", required: true },
          { name: "age", type: "number", required: false }
        ]
      },
      {
        groupName: "address",
        fields: [
          { name: "city", type: "text", required: true },
          { name: "pincode", type: "number", required: true }
        ]
      },
      {
        groupName: "documents",
        fields: [
          { name: "profilePic", type: "file", required: true }
        ]
      },
      {
        groupName: "bankDetails",
        fields: [
          { name: "accountNumber", type: "number", required: true }
        ]
      }
    ];

    this.createDynamicForm();
  }
  createDynamicForm() {
    const mainFormObj: any = {};

    this.apiData.forEach(section => {
      const groupObj: any = {};

      section.fields.forEach((field: any) => {
        groupObj[field.name] =
          field.required ? new FormControl(null, Validators.required)
                         : new FormControl(null);
      });

      mainFormObj[section.groupName] = new FormGroup(groupObj);
    });

    this.dynamicForm = new FormGroup(mainFormObj);
  }

  onFileChange(event: any, group: string, control: string) {
    const file = event.target.files[0];
    this.dynamicForm.get(group)?.get(control)?.setValue(file);
  }

  submitForm() {
    console.log(this.dynamicForm.value);
  }
  ngOnInit(): void {
    console.log(this.RemoveElemntFromArray([1, 2, 3, 4, 5, 3], 3));
    console.log(this.AccendingOrder([5, 3, 8, 1, 2]));
    console.log(this.factorial(6));
    console.log(this.Occurene("hello leela"));
    console.log(this.Occurence("test string"));
   console.log( this.MoveZeroes([0,1,0,3,12]));
   this.PrintNumbers(5);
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

  Occurene(str:string){
    let obj:any={}
    for(let i=0;i<str.length;i++){
      if(obj[str[i]]){
        obj[str[i]]=obj[str[i]]+1
      }
      else{
        obj[str[i]]=1
      }
    }
    return obj;
  }
Occurence(str:string){
    let result:any={}
    for(let i=0;i<str.length;i++){
        let char=str[i]
        if(char===' ') {
        continue}
        if(result[char]){
            result[char]++
            
        }
        else{
            result[char]=1
        }
    }
    return result;
}
removeDuplicates(arr:any[]){
    let uniqueArr:any[]=[]
    for(let i=0;i<arr.length;i++){
        if(!uniqueArr.includes(arr[i])){
            uniqueArr.push(arr[i])
        }
    }
    arr=uniqueArr
    return arr;

  }
  MoveZeroes(arr:any[]){
  for(let i=0;i<arr.length;i++){
    if(arr[i]===0){
        arr.splice(i,1)
        arr.push(0)
    }
  }
  return arr;
}

RefreshData(){
  this.dataService.refresh();
}
}
