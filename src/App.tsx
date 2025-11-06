import { useState } from 'react'
import './App.css'

// bọc dữ liệu trong local storage
const storage = {
  set(key : any, value : any){
    try  {
      localStorage.setItem(String(key), JSON.stringify(value));
    } catch (e) {
      console.log(e);
    }
  }, 
  get(key : any){
    return JSON.parse(localStorage.getItem(String(key)) || "[]");
  }, 
  remove(key : any){
    localStorage.removeItem(String(key));
  },
  clear(){
    localStorage.clear();
  }

}
function App() {

  // job/ setJob để quản lý state của thẻ input Nhập công việc 
  // jobs/ setJobs để quản lý state của danh sách cong viec
  const [job, setJob] = useState("");
  const [jobs, setJobs] = useState<string[]>(() => storage.get("jobs"));

  // state để render ra giao diện chi check job đã hoàn thành
  const [done, setDone] = useState(false);

  // state để lưu trữ công việc đã hoàn thành 
  const [doneJobs, setDoneJobs] = useState<string[]>(() => storage.get("doneJobs"));
  // Hàm handlerChange để lấy giá trị trực tiếp từ input 
  const handlerChange = (e: any) =>{
    setJob(e.target.value);
  }

  // Hàm sử lý click 
  function handlerClick(){
    if (job === "") return; // nếu job rỗng không thêm vào danh sách 
    // thêm job vào jobs để hiện thị ra danh sách 
    setJobs(prev =>{ 
      const newJobs = [...prev, job];
      storage.set("jobs", newJobs);
      return newJobs
    }
    )
    // Dặt job về rỗng 
    setJob(""); 
  }

  // xóa job khỏi jobs khi nhấn nút xóa 
  function handlerClickDelete(job: string){
    setJobs(prev => {
      const newJobs = prev.filter(item => item !== job);
      storage.set("jobs", newJobs);
      return newJobs;
    })
    setDoneJobs(prev => {
      const newDoneJobs = prev.filter(item => item !== job);
      storage.set("doneJobs", newDoneJobs);
      return newDoneJobs;
    })
  }

  // sử lý click job vào nút hoàn thành 
  function handlerJobClick(job: any){
    setDoneJobs(prev => {
      if (prev.includes(job)) {
        storage.set("doneJobs", prev.filter(item => item !== job));
        return prev.filter(item => item !== job);
      }
      const newDoneJobs = [...prev, job];
      storage.set("doneJobs", newDoneJobs);
      return newDoneJobs;
    })
  }

  function handlerClickUpdate(job:string ){
    const updateJob = prompt("Nhập công việc sửa", job);
    if (!updateJob) return;
    setJobs(prev => {
      const newJobs = prev.map(item => item === job ? updateJob : item);
      storage.set("jobs", newJobs);
      return newJobs;
    })
  

  }
  // Biến lưu job đã được tích hoàn thành để render ra giao diện 
  const fullJob =  doneJobs.map((job: string) => (
    <div key={job}>
        <li 
        style={{ display: "inline-block", width:"auto" }}
        id = "li--job">
        {job}
        </li>
        <button id="btn--delete" onClick={() => handlerClickDelete(job)}>Xóa</button>
    </div>
  )); 
  return (
    <>
    <h1>Todo App with TypeScript</h1>
    <input 
    id = "input--todo" 
    type="text" 
    value = {job}
    placeholder = "Nhập công việc" 
    onChange={handlerChange}/>
    <button id = "btn--add" onClick={handlerClick}>ADD</button>
    <br />
    <span>{job}</span>
    <h2>Danh sách công việc của bạn </h2>

    <input type="checkbox" checked={done} 
     onChange={() => setDone(!done)}
     style={{width:"20px", height:"20px"}}/>Danh sách công việc đã hoàn thành
    <ul>
    {done? (fullJob.length > 0 ? fullJob : <li>Không có công việc nào</li> ) : (jobs.map((job: string) => (
        <div id = "div--job" key ={job}>
        <input type="checkbox" id ="input--checkbox"   checked={doneJobs.includes(job)} onChange={() => handlerJobClick(job)}/>
        <li 
        style={{ display: "inline-block", width:"auto" }}
        id = "li--job">
        {job}
        </li>
        <button onClick={()=> handlerClickUpdate(job)}>Sửa</button>
        <button id="btn--delete" onClick={() => handlerClickDelete(job)}>Xóa</button>
      </div>)))}
    </ul>   
    </>
  );
}

export default App;


