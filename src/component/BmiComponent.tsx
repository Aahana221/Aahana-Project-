import React, { useState } from "react";
export default function BmiForm() {
    const [height, setHeight] = useState<number>(0);
    const [weight, setWeight] = useState<number>(0);
    function handleChangeHeight(event) {
        setHeight(Number(event.target.value));
        console.log(Number(event.target.value));
    }

    function handleChangeWeight(event) {
        setWeight(Number(event.target.value));
        console.log(Number(event.target.value));
    }

    function handleCalculate(event){
        alert("the result is:"+( weight/(height^2)));
    }



    return (<>


        <form onSubmit={handleCalculate}>
            <label>height:</label><br />
            <input onChange={handleChangeHeight} id="heightInput"
                name="frame" value={height} /><br />
            <label>weight:</label><br />
            <input onChange={handleChangeWeight} id="weightInput" />
            <br></br>
            <button style={{
                backgroundColor: '#007BFF',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                fontSize: '16px',
                borderRadius: '5px',
                cursor: 'pointer'
            }} type="submit">Calculate</button>
        </form>



    </>)
}




