export default function BmiCalculator  (weight:number , height:number) {
    var bmi = weight/(height^2)
    return (
    <>
    <h1>{weight}</h1>
    <p>{height * 2}</p>
    <p>{bmi}</p>

    </> 
)
}

