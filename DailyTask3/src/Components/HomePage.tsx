import { useNavigate } from "react-router"


function HomePage() {
  const navigate = useNavigate();

  return (
    <>
    <div className="h-screen flex justify-center">
      <div className="flex flex-col gap-2 mt-[400px]">
        <button className="border-1 w-[200px] h-[40px]" onClick={() => navigate("/maintask")}>Base ToDo</button>
        <button className="border-1 w-[200px] h-[40px]" onClick={() => navigate("/optionaltask")}>Optional ToDo</button>
      </div>
    </div> 
    </>
  )
}

export default HomePage;