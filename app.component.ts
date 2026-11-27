import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
@Component({selector:'app-root',standalone:true,imports:[CommonModule],template:`
<main><h1>Operations assistant</h1><p>Demo knowledge only. No account actions are performed.</p>
<label for="question">Your question</label><input id="question" #q maxlength="1000">
<button [disabled]="busy" (click)="ask(q.value)">Ask</button>
<p role="status" aria-live="polite">{{status}}</p><section aria-label="Answer">{{answer}}</section>
<h2>Sources</h2><ul><li *ngFor="let source of sources">{{source.text}}</li></ul></main>`,styles:[`main{max-width:48rem;margin:auto;padding:1rem;font-family:system-ui}input{width:100%;box-sizing:border-box}button{margin:1rem 0;padding:.7rem}input:focus,button:focus{outline:3px solid #164ea6}`]})
export class AppComponent {
 busy=false;status='';answer='';sources:any[]=[];
 async ask(question:string){
 if(!question.trim()){this.status='Enter a question.';return;}
 this.busy=true;this.answer='';this.sources=[];this.status='Working';
 try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question})});
 if(!response.ok||!response.body)throw Error('Request failed');
 const reader=response.body.getReader();const decoder=new TextDecoder();let pending='';
 while(true){const {value,done}=await reader.read();if(done)break;pending+=decoder.decode(value,{stream:true});let boundary;
 while((boundary=pending.indexOf('\n\n'))>=0){const frame=pending.slice(0,boundary);pending=pending.slice(boundary+2);if(!frame.startsWith('data: '))continue;
 const event=JSON.parse(frame.slice(6));if(event.type==='TEXT_MESSAGE_CONTENT')this.answer+=event.delta;if(event.type==='CUSTOM'&&event.name==='sources')this.sources=event.value;}}
 this.status='Complete';}catch{this.status='Unable to complete the request. Please retry.';}finally{this.busy=false;}
 }
}
