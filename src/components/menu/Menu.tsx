import { menu } from "../../data";
import "./menu.scss";
import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <div className="menu">
      {menu.map((item) => (
        <div key={item.id} className="item">
          <span className="title">{item.title}</span>
          {item.listItems.map((listItem) => (
            <Link key={listItem.id} to={listItem.url} className="listItem">
              <img src={listItem.icon} alt="" />
              <span className="listItemTitle">{listItem.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
