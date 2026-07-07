interface WardCardProps{
ward_name: string;
ward_no: number;
landmark: string;
motto: string;

}

export function WardCard({ ward_name, ward_no, landmark, motto }:WardCardProps) {
return (
<>
<div className="ward-card">
    <h2>{ward_name}</h2>
    <p>Ward Number:{ward_no}</p>
    <p><strong>Landmark:</strong>{landmark}</p>
    <p><em>"{motto}"</em></p>

</div>
</>
)
}