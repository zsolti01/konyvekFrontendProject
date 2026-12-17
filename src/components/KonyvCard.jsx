export default function KonyvCard(props) {
  return (
    <div className="card" style={{width: '18rem'}}>
        <img className="card-img-top" src={props.kepneve} alt={props.nev} />
        <div className="card-body">
            <h5 className="card-title">{props.nev}</h5>
            <p className="card-text">Kiadás éve: {props.kiadasEve}</p>
            <p className="card-text">Értékelés: {props.ertekeles}</p>
            <a href="#" className="btn btn-primary">Go somewhere</a>
        </div>
    </div>
  )
}
