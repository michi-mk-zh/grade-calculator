import './App.css'
import  Navbar from './components/Navbar.jsx'
import Import from "./components/Import.jsx";

function App() {
    return (
        <div className={"bg-[#9EE493]"}>
            <Navbar></Navbar>
            <div className="cotainenr-fluid m-5">
                <Import></Import>
            </div>

        </div>
    )
}

export default App
