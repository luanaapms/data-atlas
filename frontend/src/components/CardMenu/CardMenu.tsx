import "./CardMenu.css";

interface CardMenuProps {
  title: string;
  onClick?: () => void;
}

function CardMenu({ title, onClick }: CardMenuProps) {
  return (
    <div className="card-menu" onClick={onClick}>
      <h3>{title}</h3>
    </div>
  );
}

export default CardMenu;
