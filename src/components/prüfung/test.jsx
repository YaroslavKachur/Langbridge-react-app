import { Link } from "react-router-dom"
import './test.css'


export default function Test() {

    return (
        <section
        style={{
          backgroundColor: "#F9F9F9",
          height: "640px",
          width: "1072px",
          borderRadius: "25px",
          border: "solid 1px rgba(0, 0, 0, 0.3)",
      
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "30px"
          }}
        >
          <Link to="/testa1" className="test-link">A1 English test</Link>
          <Link to="/testa2" className="test-link">A2 English test</Link>
          <Link to="/testb1" className="test-link">B1 English test</Link>
        </div>
      </section>
    ) 
}