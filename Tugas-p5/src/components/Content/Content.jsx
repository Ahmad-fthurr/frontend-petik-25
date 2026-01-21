import "./Content.css"
function Content ({foto, judul, tengah, akhir})  {
    return (
        <div>
           <div className="card">
            <div>
              <img src={foto}/> 
            </div>
            <ul>
                <p>{judul}</p>
                <p>{tengah}</p>
                <p>{akhir}</p>
                <button className="detail">Detail</button>
            </ul>
           </div>
        </div>
    )
}

export default Content;