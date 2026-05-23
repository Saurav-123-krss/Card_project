
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="logo">
          <img src = {props.logoname}
            alt="image"
          />

          <button>
            Save <Bookmark size={15} />
          </button>
        </div>

        <div className="center">
          <h3>
            {props.companyName} <span>{props.postday}</span>
          </h3>

          <h2>{props.postName}</h2>

          <div className="tag">
            <h4>{props.type}</h4>
            <h4>{props.level_type}</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>{props.locationName}</p>
          </div>

          <button>Apply Now</button>
        </div>
      </div>
    </div>
  );
}

export default Card;