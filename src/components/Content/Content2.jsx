import "./Content.css"
function Content2 ({foto, judul, tengah, akhir})  {
    return (
        <div>
           <div className="card2">
            <div>
              <img src={foto}/> 
            </div>
            <ul>
                <p>{judul}</p>
                <p>{akhir}</p>
            </ul>
           </div>
        </div>
    )
}

export default Content2;