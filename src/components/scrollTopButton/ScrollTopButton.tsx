interface Props {
  onClick: () => void;
}

const ScrollTopButton = ({ onClick }: Props) => (
  <button className="scroll-top-btn" onClick={onClick}>
    ↑
  </button>
);

export default ScrollTopButton;
