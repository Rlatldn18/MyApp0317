//실습 문제 10개 6~10
function App() {
const name = "김시우"
const age = 23;
const major = "컴소과"
  return (
    <div style={{
      border:"1px solid grey",
      padding:"20px",
      width:"250px"
    }}>
      <h1>프로필</h1>
      <h2>{name}</h2>
      <p>나이 : {age}</p>
      <p>전공 : {major}</p>

      <h2>좋아하는 것</h2>
      <ul>
        <li>게임</li>
        <li>음악</li>
        <li>여행</li>
      </ul>
    </div>    
  );
}

export default App;