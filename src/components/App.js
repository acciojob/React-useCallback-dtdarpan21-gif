import React,{useState, usecallback} from "react";
const SkillList = React.memo(({skilss,onDelete})=>{
    console.log("SkillList rendered");

      return (
    <ul>
      {skills.map((skill, idx) => (
        <li
          key={idx}
          id={`skill-number-${idx}`}
          onClick={() => onDelete(skill)}
          style={{ cursor: "pointer", margin: "10px 0" }}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
});

function UseCallbackComp(){
    const [skills, setSkills] = useState([
        "HTML",
        "CSS",
        "JavaScript",
        "React",

    ]);

    const [input, setInput] = useState("");
    const addSkill = useCallback(()=>{

        if(!newSkill) return;

        if(
            skills.some(
                skill=> skill.toLowerCase()=== newSkill.toLowerCase()
            )
            
        
        ) {
            return;
        }

        setSkills(prev => [...prev, newSkill]);
        setInput("");
        

    },[input, skills]);

    const deleteSkill = useCallback((skillToDelete)=> {
        setSkills(prev=>
            prev.filter(skill => skill !== skillToDelete)

        );
    
    },[]);

    return (
        <div>
            <h1
                id = "heading"> Skills List
            </h1>

            <input 
            id = "skill- input"
            type = "text"
            placeholder ="Enter a skill"
            value ={input}
            onChange = {(e) => setInput(e.target.value)}>

            </input>
            <button
            id = "skill-add-btn"
            onClick = {addSkill}>

            </button>
            <SkillList
            skills = {skills}
            onDelete = {deleteSkill}
            />
        </div>
    );
}

export default UseCallbackComp;