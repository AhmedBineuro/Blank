import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

interface CalcState{operation:string,ans:number};
interface Button{
    label:string,
    row:number,
    rowEnd?:number,
    col:number,
    colEnd?:number,
};
interface Secret{
    key:string,
    link:string
}
var secrets: { [key: string]: string }={

        "1243115242-31535321":"https://www.youtube.com",
        "813321+225221":"https://www.github.com"
}

var buttons:Button[]=[
    {
        label:"+",
        row:1,
        col:4

    },
    {
        label:"-",
        row:2,
        col:4

    },
    {
        label:"x",
        row:3,
        col:4

    },
    {
        label:"÷",
        row:4,
        col:4

    },
    {
        label:"1",
        row:1,
        col:1

    },
    {
        label:"2",
        row:1,
        col:2

    },
    {
        label:"3",
        row:1,
        col:3

    },
    {
        label:"4",
        row:2,
        col:1

    }
    ,
    {
        label:"5",
        row:2,
        col:2

    },
    {
        label:"6",
        row:2,
        col:3

    },
    {
        label:"7",
        row:3,
        col:1

    },
    {
        label:"8",
        row:3,
        col:2

    },
    {
        label:"9",
        row:3,
        col:3

    },
    {
        label:".",
        row:4,
        col:1
    },
    {
        label:"0",
        row:4,
        col:2

    },
    {
        label:"=",
        row:4,
        col:3
    },
    {
        label:"00",
        row:5,
        col:1

    },
    {
        label:"000",
        row:5,
        col:2
    }
    ,
    {
        label:"C",
        row:5,
        col:3
    }

];
interface Operation{
    lhs:number
    rhs:number
    operation:string
    lhsAssigned:boolean
}
@Component({
  selector: 'calculator',
  imports: [CommonModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class Calculator{
    secretLink="";
    currentOperation:Operation={
        lhs:0,
        rhs:0,
        operation:"",
        lhsAssigned:false
    };
    state:CalcState={
        operation:"",
        ans:0
    };
    buttongrid=buttons
    displayAns=false;
    historyStack:CalcState[]=[]
    ComputeOperation(){
        this.CheckSecret()
        var val:number=0;
        switch(this.currentOperation.operation){
            case "+":
                val=this.currentOperation.lhs+this.currentOperation.rhs;
                break;
            case "-":
                val=this.currentOperation.lhs-this.currentOperation.rhs;
                break;
            case "x":
                val=this.currentOperation.lhs*this.currentOperation.rhs;
                break;
            case "÷":
                val=this.currentOperation.lhs/this.currentOperation.rhs;
                break;
        }
        this.state.ans=val;
        let historyState:CalcState={...this.state};
        this.historyStack.push(historyState);
        this.state.operation="";
        this.displayAns=true;
        this.currentOperation.lhs=0;
        this.currentOperation.rhs=0;
        this.currentOperation.operation='';
        this.currentOperation.lhsAssigned=false;
    }
    UpdateOperation(label:string){
        if(label==="C"){
            this.state.operation="";
            this.currentOperation.lhs=0;
            this.currentOperation.rhs=0;
            this.currentOperation.lhsAssigned=false;
        }
        else if(label==='x'||label==='+'||label==='-'||label==='÷'||label==='=')
            {
                //If we haven't inputted anything, set answer as left side
                if(this.state.operation===""){
                    this.currentOperation.lhs=this.state.ans;
                    this.state.operation+=String(this.state.ans);
                    this.currentOperation.lhsAssigned=true;
                    console.log("Assigned LHS from ANS");
                }
                else{
                    //If there is something typed and the lhs is already assigned
                    if(!this.currentOperation.lhsAssigned){
                        this.currentOperation.lhs=Number(this.state.operation);
                        this.currentOperation.lhsAssigned=true;
                        console.log("Assigned LHS from text");
                    }
                    else{
                        let temp=this.state.operation.indexOf(this.currentOperation.operation,1)+1
                        if(temp<this.state.operation.length){
                            this.currentOperation.rhs=Number(this.state.operation.slice(temp));
                            this.currentOperation.lhsAssigned=false;
                            console.log("LHS False");
                        }
                        
                    }
                }
                if(label==='=')
                {
                    if(this.currentOperation.lhsAssigned)
                        this.currentOperation.rhs=0;
                    this.ComputeOperation();
                }
                else if((this.currentOperation.operation!=="")){
                    console.log(this.currentOperation)
                    if(this.currentOperation.lhsAssigned)
                    {
                        console.log("Replaced operation");
                        this.currentOperation.operation=label;
                        this.state.operation=this.state.operation.slice(0,this.state.operation.length-1);
                    }
                    else{
                        this.ComputeOperation();
                        this.currentOperation.lhs=this.state.ans;
                        this.state.operation+=String(this.state.ans);
                        this.currentOperation.lhsAssigned=true;
                        this.state.operation=String(this.currentOperation.lhs);
                        this.currentOperation.operation=label;
                    }
                }
                else
                    this.currentOperation.operation=label;
            }
            if((label!=='=')&&(label!=='C'))
                this.state.operation+=label;
    }
    GetGridStyleString(start:number,end?:number){
        return end ? `${start}/${end}` : `${start}`;
    }
    SetFromHistory(index:number){
        let reverseIndex=this.historyStack.length-1-index;
        this.historyStack=this.historyStack.slice(0,reverseIndex+1);
        let selected={...this.historyStack[reverseIndex]};
        console.log(this.historyStack);
        this.state={...selected,operation:""};
        this.currentOperation={
            lhs:selected.ans,
            rhs:0,
            operation:"",
            lhsAssigned:true,
        };
    }
    CheckSecret(){
        if(this.state.operation in secrets)
            this.secretLink=secrets[this.state.operation];
        else this.secretLink="";
    }

}